import type { BaseType } from "./interfaces";

// Icons of uniques that upstream's items.ndjson has as "%NOT_FOUND%", by "refName|base".
// Kept here and not in the data files, which upstream regenerates (merge conflicts).
// Only used while the data has no icon, so entries can be removed once upstream has them.
const ICON_URL = "https://web.poecdn.com/gen/image/";
const UNIQUE_ICONS: Record<string, string> = {
  "Abyssus|Goliath Greathelm":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvQWJ5c3N1cyIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/a895021d38/Abyssus.png",
  "Aegis Aurora|Deified Crest Shield":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvT2ZmaGFuZC9TaGllbGRzL1VuaXF1ZXMvQWVnaXNBdXJvcmEiLCJ3IjoyLCJoIjozLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/77669e466b/AegisAurora.png",
  "Agnar|Runemastered Vampiric Longsword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9BZ25hciIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3fc3ec385a/Agnar.png",
  "Agnar|Vampiric Longsword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9BZ25hciIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3fc3ec385a/Agnar.png",
  "Ako's Answer|Barrier Quarterstaff":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9XYXJTdGF2ZXMvVW5pcXVlcy9Ba29zQW5zd2VyIiwidyI6MiwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/04b908a1c8/AkosAnswer.png",
  "Ancestral Arbalest|Piercing Crossbow":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Dcm9zc2Jvd3MvVW5pcXVlcy9Jcm9uQ29tbWFuZGVyIiwidyI6MiwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/ff13ee3419/IronCommander.png",
  "Ashcaller|Searing Wand":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9XYW5kcy9VbmlxdWVzL0FzaGNhbGxlciIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/925b0d09b6/Ashcaller.png",
  "Belmund's Bandolier|Loaded Belt":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvVW5pcXVlcy9CZWxtdW5kc0JhbmRvbGllciIsInciOjIsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/6f5815540d/BelmundsBandolier.png",
  "Belmund's Bane|Winged Dagger":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvQmVsbXVuZHNCYW5lIiwidyI6MSwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/80d83e8296/BelmundsBane.png",
  "Benevolence|Commander Sword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9PbmVIYW5kU3dvcmRzL1VuaXF1ZXMvQ2hheXVsYXNTd29yZCIsInciOjIsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/ecf946f6a0/ChayulasSword.png",
  "Bonemeld|Gold Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL0JvbmVtZWxkIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/029adcf607/Bonemeld.png",
  "Caged Mammoth|Titan Mitts":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvQmFzZXR5cGVzL0dsb3Zlc1N0cjA3IiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/92aa3d93b7/GlovesStr07.png",
  "Cradle of Blood|Anemic Flask":
    "WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvVW5pcXVlcy9DcmFkbGVPZkJsb29kIiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/a4d8ff756f/CradleOfBlood.png",
  "Daresso's Defiance|Gladiator Armour":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9VbmlxdWVzL0RhcmVzc29zRGVmaWFuY2UiLCJ3IjoyLCJoIjozLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/1475d05e57/DaressosDefiance.png",
  "Death's Hand|Clasped Sceptre":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9TY2VwdGVycy9VbmlxdWVzL0RlYXRoc0hhbmQiLCJ3IjoyLCJoIjozLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/94aa43c2ea/DeathsHand.png",
  "Dreadroar|Bloodstone Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL0RyZWFkcm9hciIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/a11fe99db0/Dreadroar.png",
  "Dreamer's Benediction|Spiral Wraps":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvVW5pcXVlcy9IYW5kT2ZUaGVMb3JkcyIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/ecf8e206ad/HandOfTheLords.png",
  "Duskblight|Bold Sabatons":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9VbmlxdWVzL0R1c2tibGlnaHQiLCJ3IjoyLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b513d099ef/Duskblight.png",
  "Edge of Confluence|Arced Blade":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9FZGdlT2ZDb25mbHVlbmNlIiwidyI6MiwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/935435aee8/EdgeOfConfluence.png",
  "Elysium|Sickle Sword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9PbmVIYW5kU3dvcmRzL1VuaXF1ZXMvV2FycGVkSG9yaXpvbiIsInciOjIsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3bf7dc9582/WarpedHorizon.png",
  "Ervig's Cane|Druidic Staff":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvVW5pcXVlcy9FcnZpZ3NSdWluIiwidyI6MSwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/9b34fdd864/ErvigsRuin.png",
  "Fellflight|Stellar Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL0ZlbGxmbGlnaHQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/9150bbfdc2/Fellflight.png",
  "Fidelio|Shaded Mask":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvRmlkZWxpbyIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2962fbab04/Fidelio.png",
  "Grasp of Undeath|Galvanic Wand":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9XYW5kcy9VbmlxdWVzL1JvZE9mRW5lcnZhdGlvbiIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/acc33166ec/RodOfEnervation.png",
  "Greentusk|Sanctuary Sword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9PbmVIYW5kU3dvcmRzL1VuaXF1ZXMvR3JlZW50dXNrIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/05c75a3f37/Greentusk.png",
  "Hand of Weeping Black|Rattling Sceptre":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9TY2VwdGVycy9VbmlxdWVzL0FybU9mU2FyZXNoIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/084b7bd7d4/ArmOfSaresh.png",
  "Hiltless|Arced Blade":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9IaWx0bGVzcyIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/c4564730ca/Hiltless.png",
  "Hiltless|Runeforged Arced Blade":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9IaWx0bGVzcyIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/c4564730ca/Hiltless.png",
  "Hinekora's Will|Stellar Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL0hpbmVrb3Jhc0ZhcnNpZ2h0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/5a6cb501f7/HinekorasFarsight.png",
  "Kaom's Roots|Monument Greaves":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9VbmlxdWVzL0thb21zUm9vdHMiLCJ3IjoyLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/f6ec930151/KaomsRoots.png",
  "Makoto|Cursed Blade":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9NYWtvdG8iLCJ3IjoyLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/3e58cf2357/Makoto.png",
  "Nighthowl|Lunar Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL05pZ2h0aG93bCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/06fce48794/Nighthowl.png",
  "Nightwalker|Frayed Shoes":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9VbmlxdWVzL1NoYWRvd3N0ZXAiLCJ3IjoyLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/4adfcbd807/Shadowstep.png",
  "Oro's Sacrifice|Twilight Longsword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9Pcm9zU2FjcmlmaWNlIiwidyI6MiwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/5dbef75708/OrosSacrifice.png",
  "Pale Sovereign's Demand|Diamond":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvSmV3ZWxzL1VuaXF1ZXMvQ29ucXVlcm9yc0RlbWFuZCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3588dd97d7/ConquerorsDemand.png",
  "Penance|Conscripted Instrument":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Dcm9zc2Jvd3MvVW5pcXVlcy9WYW1waXJpY0Nyb3NzYm93IiwidyI6MiwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/8f6feccf19/VampiricCrossbow.png",
  "Reins of the Lord|Scarlet Pendant":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL1JlaW5zT2ZUaGVMb3JkIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4c8ba9fa57/ReinsOfTheLord.png",
  "Riptide|Seaglass Spear":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9PbmVIYW5kU3BlYXJzL1VuaXF1ZXMvRGVwdGhjaGFyZ2UiLCJ3IjoxLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/315342f802/Depthcharge.png",
  "Sable Edge|Covetous Blade":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9SZWFjaE9mTmlnaHQiLCJ3IjoyLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/2f16be5e28/ReachOfNight.png",
  "Screamcatcher|Roaring Staff":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvVW5pcXVlcy9TY3JlYW1jYXRjaGVyIiwidyI6MSwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/905cdd0c2f/Screamcatcher.png",
  "Seske's Spoon|Crone Knife":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvSGVhZHNjcmFtYmxlciIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/6535366ba2/Headscrambler.png",
  "Seven-League Step|Featherweight Boots":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9VbmlxdWVzL1NldmVuTGVhZ3VlU3RlcCIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/e9b4c7a81a/SevenLeagueStep.png",
  "Shattered Moon|Frigid Wand":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9XYW5kcy9VbmlxdWVzL1NoYXR0ZXJlZE1vb24iLCJ3IjoxLCJoIjozLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/5b10439740/ShatteredMoon.png",
  "Shiversting|Bastard Sword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9TaGl2ZXJzdGluZyIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/45e601d0c2/Shiversting.png",
  "Shiversting|Runeforged Bastard Sword":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Ud29IYW5kU3dvcmRzL1VuaXF1ZS9TaGl2ZXJzdGluZyIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/45e601d0c2/Shiversting.png",
  "Siegebreaker|Ornate Belt":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvVW5pcXVlcy9TaWVnZWJyZWFrZXIiLCJ3IjoyLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/67c4839f80/Siegebreaker.png",
  "Solerai's Radiance|Plate Belt":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvVW5pcXVlcy9Tb2xlcmFpc1JhZGlhbmNlIiwidyI6MiwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/548d34f365/SoleraisRadiance.png",
  "Sorrowshroud|Ascetic Garb":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9VbmlxdWVzL1NvcnJvd3Nocm91ZCIsInciOjIsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4b0c44ddfd/Sorrowshroud.png",
  "Spinehail|Penetrating Quiver":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvUXVpdmVycy9VbmlxdWVzL1NwaW5laGFpbCIsInciOjIsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/9b0560aade/Spinehail.png",
  "Stalwart Ode|Laminate Buckler":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvT2ZmaGFuZC9TaGllbGRzL1VuaXF1ZXMvTWFnZWd1YXJkIiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/b9a7a9a620/Mageguard.png",
  "The Celestial Brace|Destroyer Mitts":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvVW5pcXVlcy9UaGVDZWxlc3RpYWxCcmFjZSIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/f6987922c2/TheCelestialBrace.png",
  "The Flame of Hope|Tribal Bow":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Cb3dzL1VuaXF1ZXMvVGhlRmxhbWVPZkhvcGUiLCJ3IjoyLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/5908610b73/TheFlameOfHope.png",
  "The Hallowed Monarch|Lavish Crown":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvVGhlSGFsbG93ZWRNb25hcmNoIiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/46c9baf4db/TheHallowedMonarch.png",
  "The Honoured Dead|Closed Helm":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvRGV2b3Rpb25IZWxtIiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/1f3d5c05b7/DevotionHelm.png",
  "The Leviathan|Chieftain Cuirass":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9VbmlxdWVzL1RoZUxldmlhdGhhbiIsInciOjIsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/9732c845b1/TheLeviathan.png",
  "The Sands of Time|Chronal Sceptre":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9TY2VwdGVycy9VbmlxdWVzL1RoZVNhbmRzT2ZUaW1lIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/54addf42a7/TheSandsOfTime.png",
  "The Thaumic Draw|Volant Quiver":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvUXVpdmVycy9VbmlxdWVzL1RoZVRoYXVtaWNEcmF3IiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a9e0de4497/TheThaumicDraw.png",
  "The Wanderer|Leather Vest":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9VbmlxdWVzL1RoZVdhbmRlcmVyIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/eb6998ee41/TheWanderer.png",
  "The Watcher in the Dark|Rotwood Oar":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvVW5pcXVlcy9TY3VsbFN0YWZmIiwidyI6MSwiaCI6NCwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/bbc81c7ad7/ScullStaff.png",
  "Torchoak Step|Reefsteel Greaves":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9VbmlxdWVzL1RvcmNob2FrU3RlcCIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/bc0b065aee/TorchoakStep.png",
  "Vile Communion|Lapis Amulet":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9VbmlxdWVzL1ZpbGVDb21tdW5pb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/83ac6f4d39/VileCommunion.png",
  "Viper's Pledge|Bloodletting Dagger":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvVGhlUml2ZXIiLCJ3IjoxLCJoIjozLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/817a177f39/TheRiver.png",
  "Windripper|Greatbow":
    "WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9Cb3dzL1VuaXF1ZXMvV2luZHJpcHBlciIsInciOjIsImgiOjQsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4f6086d838/Windripper.png",
};

/** Fills in the icon of a unique that has none in the item data. */
export function fillUniqueIcon(item: BaseType): BaseType {
  if (item.namespace === "UNIQUE" && item.icon === "%NOT_FOUND%") {
    const icon = UNIQUE_ICONS[`${item.refName}|${item.unique?.base}`];
    if (icon) item.icon = ICON_URL + icon;
  }
  return item;
}
