import { beforeEach, describe, expect, it, vi } from "vitest";
import { ItemFilters } from "@/web/price-check/filters/interfaces";
import { ParsedItem } from "@/parser";
import { useTradeApi } from "@/web/price-check/trade/trade-api";
import {
  createTradeRequest,
  PricingResult,
  requestResults,
  requestTradeResultList,
} from "@/web/price-check/trade/pathofexile-trade";
import { setupTests } from "@specs/vitest.setup";
import { init } from "@/assets/data";

vi.mock("@/web/price-check/trade/pathofexile-trade", () => {
  return {
    createTradeRequest: vi.fn(),
    requestTradeResultList: vi.fn(),
    requestResults: vi.fn(),
  };
});

describe("useTradeApi", () => {
  let composableResult: ReturnType<typeof useTradeApi>;

  beforeEach(async () => {
    setupTests();
    await init("en");
    composableResult = useTradeApi();
    vi.clearAllMocks();
  });

  it("initializes error and results as empty", () => {
    expect(composableResult.error.value).toBeNull();
    expect(composableResult.searchResult.value).toBeNull();
  });

  it("when trade request throws, error is set", async () => {
    vi.mocked(createTradeRequest).mockImplementation(() => {
      throw new Error("test");
    });

    expect(composableResult.error.value).toBeNull();
    await composableResult.search({} as ItemFilters, [], {} as ParsedItem);
    expect(composableResult.error.value).toBe("test");
    expect(createTradeRequest).toHaveBeenCalled();
  });

  it.each([
    [1, 1],
    [10, 1],
    [11, 2],
    [20, 2],
    [21, 3],
  ])(
    "%#. when result list has %i result(s), requestResults is called %i time(s)",
    async (resultCount, expectedCalls) => {
      vi.mocked(createTradeRequest).mockReturnValue(
        {} as ReturnType<typeof createTradeRequest>,
      );
      vi.mocked(requestTradeResultList).mockResolvedValue({
        id: "test",
        result: Array.from({ length: resultCount }, (_, i) => `test-${i}`),
        total: resultCount,
        inexact: false,
      });
      vi.mocked(requestResults).mockResolvedValue([
        {} as unknown as PricingResult,
      ]);

      expect(composableResult.error.value).toBeNull();
      await composableResult.search(
        { trade: { league: "test" } } as ItemFilters,
        [],
        {} as ParsedItem,
      );
      expect(composableResult.error.value).toBeNull();
      expect(requestResults).toHaveBeenCalledTimes(expectedCalls);
    },
  );

  describe("fetching more pages", () => {
    // one listing per result id; `seller` picks its account
    function mockSearch(resultCount: number, seller: (idx: number) => string) {
      vi.mocked(createTradeRequest).mockReturnValue(
        {} as ReturnType<typeof createTradeRequest>,
      );
      vi.mocked(requestTradeResultList).mockResolvedValue({
        id: "test",
        result: Array.from({ length: resultCount }, (_, i) => `${i}`),
        total: resultCount,
        inexact: false,
      });
      let running = 0;
      let maxRunning = 0;
      vi.mocked(requestResults).mockImplementation(async (_query, ids) => {
        running += 1;
        maxRunning = Math.max(maxRunning, running);
        // later pages answer first, to check the order results are added in
        await new Promise((resolve) =>
          setTimeout(resolve, 50 - Number(ids[0]) / 5),
        );
        running -= 1;
        return ids.map(
          (id) =>
            ({
              id,
              accountName: seller(Number(id)),
              priceAmount: Number(id),
              priceCurrency: "exalted",
            }) as unknown as PricingResult,
        );
      });
      return { maxRunning: () => maxRunning };
    }

    async function search() {
      await composableResult.search(
        { trade: { league: "test" } } as ItemFilters,
        [],
        {} as ParsedItem,
      );
      expect(composableResult.error.value).toBeNull();
    }

    it("requests up to 3 pages at once and keeps results in page order", async () => {
      // one seller: never enough distinct sellers, so it fetches all 100
      const stats = mockSearch(100, () => "same");
      await search();
      expect(requestResults).toHaveBeenCalledTimes(10);
      expect(stats.maxRunning()).toBe(3);
      // all listed by one account, grouped into the first result
      expect(composableResult.groupedResults.value).toHaveLength(1);
      expect(composableResult.groupedResults.value[0].listedTimes).toBe(100);
    });

    it("adds pages in order even when a later page answers first", async () => {
      // a new seller every 10 listings
      mockSearch(100, (idx) => `seller-${Math.floor(idx / 10)}`);
      await search();
      const prices = composableResult.groupedResults.value.map(
        (r) => r.priceAmount,
      );
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    it("stops once there are enough distinct sellers", async () => {
      // every listing from a different seller: the first two pages are enough
      mockSearch(100, (idx) => `seller-${idx}`);
      await search();
      expect(requestResults).toHaveBeenCalledTimes(2);
    });

    it("fails the search when a page fails", async () => {
      mockSearch(100, () => "same");
      const ok = vi.mocked(requestResults).getMockImplementation()!;
      vi.mocked(requestResults).mockImplementation(async (query, ids, opts) => {
        if (ids[0] === "30") throw new Error("page failed");
        return ok(query, ids, opts);
      });
      await composableResult.search(
        { trade: { league: "test" } } as ItemFilters,
        [],
        {} as ParsedItem,
      );
      expect(composableResult.error.value).toBe("page failed");
    });
  });
});
