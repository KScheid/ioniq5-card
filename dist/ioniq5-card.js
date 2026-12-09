/* Ioniq 5 Card — built file, edit src/ioniq5-card.js instead. Icons: Material Design Icons (Apache-2.0). */
/*
 * Ioniq 5 Card — a compact, Bubble Card–style status card for Hyundai / Kia EVs in
 * Home Assistant. Works with either integration:
 *   - Hyundai / Kia Connect (kia_uvo)                    — most regions
 *   - Kia / Hyundai / Genesis US (ha_kia_hyundai)       — US-registered cars
 *
 *   type: custom:ioniq5-card
 *
 * Every option is optional. Entities are discovered automatically; anything your
 * account does not expose is simply hidden.
 */

const IONIQ5_CARD_VERSION = '1.2.0';

const ICONS = {"lightningBolt":"M11 15H6L13 1V9H18L11 23V15Z","lock":"M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z","lockOpenVariant":"M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z","carDoor":"M19,14H16V16H19V14M22,21H3V11L11,3H21A1,1 0 0,1 22,4V21M11.83,5L5.83,11H20V5H11.83Z","carBack":"M6,11L7,7H17L18,11M18.92,6C18.71,5.4 18.14,5 17.5,5H6.5C5.86,5 5.29,5.4 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V18H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6M7,16H5V14H7V16M19,16H17V14H19V16M14,16H10V14H14V16Z","fan":"M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z","thermometer":"M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z","carBattery":"M4,3V6H1V20H23V6H20V3H14V6H10V3H4M3,8H21V18H3V8M15,10V12H13V14H15V16H17V14H19V12H17V10H15M5,12V14H11V12H5Z","carTireAlert":"M11,13H13V15H11V13M11,5H13V11H11V5M17,4.76C18.86,6.19 20,8.61 20,11C20,14 18.33,16.64 15.86,18H8.14C5.67,16.64 4,14 4,11C4,8.61 5.09,6.17 7,4.76V2H5V3.86C3.15,5.68 2,8.2 2,11C2,13.8 3.15,16.32 5,18.14V22H7V20H9V22H11V20H13V22H15V20H17V22H19V18.14C20.85,16.32 22,13.8 22,11C22,8.2 20.85,5.68 19,3.86V2H17V4.76Z","counter":"M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z","heartPulse":"M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z","mapMarker":"M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z","home":"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z","refresh":"M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z","evPlugCcs1":"M7.5 20C7.5 20.8 6.8 21.5 6 21.5S4.5 20.8 4.5 20 5.2 18.5 6 18.5 7.5 19.2 7.5 20M18 18.5C17.2 18.5 16.5 19.2 16.5 20S17.2 21.5 18 21.5 19.5 20.8 19.5 20 18.8 18.5 18 18.5M22 20C22 22.2 20.2 24 18 24H6C3.8 24 2 22.2 2 20S3.8 16 6 16H6.3C4.3 14.4 3 11.8 3 9C3 4 7 0 12 0S21 4 21 9C21 11.8 19.7 14.4 17.7 16H18C20.2 16 22 17.8 22 20M12 16C15.9 16 19 12.9 19 9S15.9 2 12 2 5 5.1 5 9 8.1 16 12 16M20 20C20 18.9 19.1 18 18 18H6C4.9 18 4 18.9 4 20S4.9 22 6 22H18C19.1 22 20 21.1 20 20M12.9 6.3C12.9 5.3 13.7 4.5 14.7 4.5S16.5 5.3 16.5 6.3 15.7 8.1 14.7 8.1 12.9 7.3 12.9 6.3M7.5 6.3C7.5 5.3 8.3 4.5 9.3 4.5S11.1 5.3 11.1 6.3 10.3 8.1 9.3 8.1 7.5 7.3 7.5 6.3M9.3 10.2C9.3 10.8 8.8 11.3 8.2 11.3C7.6 11.3 7.1 10.8 7.1 10.2S7.5 9 8.1 9C8.8 9 9.3 9.6 9.3 10.2M13.8 12.7C13.8 13.7 13 14.5 12 14.5S10.2 13.7 10.2 12.7 11 10.9 12 10.9 13.8 11.7 13.8 12.7M17 10.2C17 10.8 16.5 11.3 15.9 11.3C15.3 11.3 14.8 10.8 14.8 10.2S15.2 9 15.9 9C16.5 9 17 9.6 17 10.2","keyAlert":"M4 6.5C4 4 6 2 8.5 2S13 4 13 6.5C13 8.46 11.75 10.13 10 10.74V15H13V18H10V22H7V10.74C5.25 10.13 4 8.46 4 6.5M7 6.5C7 7.33 7.67 8 8.5 8S10 7.33 10 6.5 9.33 5 8.5 5 7 5.67 7 6.5M18 7H20V13H18M18 17H20V15H18","alertCircle":"M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z","snowflake":"M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z","wiperWash":"M13,6C13,5.7 13.1,4.6 13.8,3.8L12,2.4L10.2,3.9C10.9,4.6 11,5.7 11,6C4.7,6.4 2,11 2,11L9,18C9,18 9.7,16.7 11,16.2V18.3C10.4,18.6 10,19.3 10,20A2,2 0 0,0 12,22A2,2 0 0,0 14,20C14,19.3 13.6,18.6 13,18.3V16.2C14.3,16.7 15,18 15,18L22,11C22,11 19.3,6.5 13,6M11,14.1C10.2,14.3 9.5,14.6 8.9,15.1L4.7,10.9C5.8,9.8 7.8,8.3 11,8.1V14.1M15.1,15.1C14.5,14.7 13.8,14.3 13,14.1V8.1C16.2,8.4 18.2,9.8 19.3,10.9L15.1,15.1M18,1.3L17.3,3.2C16.6,2.9 15.5,2.9 14.7,3.2L14,1.3C15.2,0.9 16.8,0.9 18,1.3M21,6H19C19,6 19,4.7 18.2,3.9L19.7,2.6C21,4 21,5.9 21,6M4.2,2.6L5.7,3.9C5,4.7 5,6 5,6H3C3,5.9 3,4 4.2,2.6M10,1.3L9.3,3.2C8.6,2.9 7.5,2.9 6.7,3.2L6,1.3C7.2,0.9 8.8,0.9 10,1.3Z","carBrakeAlert":"M11,15H13V17H11V15M11,7H13V13H11V7M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M12,19C8.14,19 5,15.86 5,12C5,8.14 8.14,5 12,5C15.86,5 19,8.14 19,12C19,15.86 15.86,19 12,19M20.5,20.5C22.66,18.31 24,15.31 24,12C24,8.69 22.66,5.69 20.5,3.5L19.42,4.58C21.32,6.5 22.5,9.11 22.5,12C22.5,14.9 21.32,17.5 19.42,19.42L20.5,20.5M4.58,19.42C2.68,17.5 1.5,14.9 1.5,12C1.5,9.11 2.68,6.5 4.58,4.58L3.5,3.5C1.34,5.69 0,8.69 0,12C0,15.31 1.34,18.31 3.5,20.5L4.58,19.42Z","evStation":"M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z","steering":"M13,19.92C14.8,19.7 16.35,18.95 17.65,17.65C18.95,16.35 19.7,14.8 19.92,13H16.92C16.7,14 16.24,14.84 15.54,15.54C14.84,16.24 14,16.7 13,16.92V19.92M10,8H14L17,11H19.92C19.67,9.05 18.79,7.38 17.27,6C15.76,4.66 14,4 12,4C10,4 8.24,4.66 6.73,6C5.21,7.38 4.33,9.05 4.08,11H7L10,8M11,19.92V16.92C10,16.7 9.16,16.24 8.46,15.54C7.76,14.84 7.3,14 7.08,13H4.08C4.3,14.77 5.05,16.3 6.35,17.6C7.65,18.9 9.2,19.67 11,19.92M12,2C14.75,2 17.1,3 19.05,4.95C21,6.9 22,9.25 22,12C22,14.75 21,17.1 19.05,19.05C17.1,21 14.75,22 12,22C9.25,22 6.9,21 4.95,19.05C3,17.1 2,14.75 2,12C2,9.25 3,6.9 4.95,4.95C6.9,3 9.25,2 12,2Z","carElectric":"M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z","batteryCharging":"M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15","battery":"M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z","powerPlug":"M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z","carDefrostFront":"M15,23C14.7,23 14.5,22.9 14.3,22.7C13.9,22.3 14,21.7 14.4,21.3V21.3C14.9,20.9 16.1,19.5 16.1,18.4C16.1,17.8 15.7,17.2 15.3,16.5C14.8,15.7 14.1,14.7 14.1,13.5C14.1,11.2 15.4,10.3 15.6,10.2C16.1,9.9 16.7,10.1 17,10.5C17.3,11 17.1,11.6 16.7,11.9V11.9C16.7,11.9 16.2,12.3 16.2,13.5C16.2,14.1 16.6,14.7 17,15.4C17.5,16.2 18.2,17.2 18.2,18.4C18.2,20.6 16.1,22.6 15.9,22.8C15.5,22.9 15.2,23 15,23M11.7,22.7C11.9,22.5 14,20.5 14,18.3C14,17.1 13.4,16.1 12.8,15.3C12.4,14.6 12,14 12,13.4C12,12.2 12.5,11.8 12.5,11.8V11.8C13,11.5 13.1,10.9 12.8,10.4C12.5,9.9 11.9,9.8 11.4,10.1C11.2,10.2 9.9,11.1 9.9,13.4C9.9,14.6 10.5,15.6 11.1,16.4C11.5,17.1 11.9,17.7 11.9,18.3C11.9,19.4 10.7,20.8 10.2,21.2V21.2C9.8,21.6 9.8,22.2 10.1,22.6C10.3,22.8 10.6,22.9 10.8,22.9C11.2,23 11.5,22.9 11.7,22.7M7.7,22.7C7.9,22.5 10,20.5 10,18.3C10,17.1 9.4,16.1 8.8,15.3C8.4,14.7 8,14.1 8,13.4C8,12.2 8.5,11.8 8.5,11.8V11.8C9,11.5 9.1,10.9 8.8,10.4C8.6,10 7.9,9.9 7.5,10.1C7.3,10.2 6,11.1 6,13.4C6,14.6 6.6,15.6 7.2,16.4C7.6,17.1 8,17.7 8,18.3C8,19.4 6.8,20.8 6.3,21.2V21.2C5.9,21.6 5.9,22.2 6.2,22.6C6.5,22.9 6.7,23 7,23C7.2,23 7.5,22.9 7.7,22.7M12,3C9.4,3 1,3.3 1,7C1,9.4 2.2,15.4 2.8,18H4L4.8,18H5V16H4.4C3.8,13.1 3,8.8 3,7C3,6 7.4,5 12,5C16.6,5 21,6 21,7C21,8.8 20.2,13.1 19.6,16H19V18H19.2L20,18H21.2C21.8,15.4 23,9.4 23,7C23,3.3 14.6,3 12,3Z","clockOutline":"M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z","carWindshield":"M22.63 15.5L20.21 5.85A1 1 0 0 0 19.14 5.1C17.8 5.24 14.14 5.5 12 5.5S6.2 5.24 4.86 5.1A1 1 0 0 0 3.79 5.85L1.37 15.5A1.5 1.5 0 0 0 2.55 17.36A61.5 61.5 0 0 0 12 18A61.5 61.5 0 0 0 21.45 17.36A1.5 1.5 0 0 0 22.63 15.5Z","carKey":"M9 0C7.3 0 6 1.3 6 3S7.3 6 9 6C10.3 6 11.4 5.2 11.8 4H14V6H16V4H18V2H11.8C11.4 .8 10.3 0 9 0M9 2C9.6 2 10 2.4 10 3S9.6 4 9 4 8 3.6 8 3 8.4 2 9 2M6.5 8C5.8 8 5.3 8.4 5.1 9L3 15V23C3 23.6 3.4 24 4 24H5C5.6 24 6 23.6 6 23V22H18V23C18 23.6 18.4 24 19 24H20C20.6 24 21 23.6 21 23V15L18.9 9C18.7 8.4 18.1 8 17.5 8H6.5M6.5 9.5H17.5L19 14H5L6.5 9.5M6.5 16C7.3 16 8 16.7 8 17.5S7.3 19 6.5 19 5 18.3 5 17.5 5.7 16 6.5 16M17.5 16C18.3 16 19 16.7 19 17.5S18.3 19 17.5 19 16 18.3 16 17.5 16.7 16 17.5 16Z","carOff":"M20.5,19.85L6.41,5.76L2.41,1.76L1.11,3L4.57,6.46L3,11V19A1,1 0 0,0 4,20H5A1,1 0 0,0 6,19V18H16.11L20.84,22.73L22.11,21.46L20.5,19.85M6.5,15A1.5,1.5 0 0,1 5,13.5A1.5,1.5 0 0,1 6.5,12A1.5,1.5 0 0,1 8,13.5A1.5,1.5 0 0,1 6.5,15M5,10L5.78,7.67L8.11,10H5M17.5,5.5L19,10H13.2L16.12,12.92C16.5,12.17 17.37,11.86 18.12,12.21C18.87,12.57 19.18,13.47 18.83,14.21C18.68,14.5 18.43,14.77 18.12,14.92L21,17.8V11L18.92,5C18.71,4.4 18.14,4 17.5,4H7.2L8.7,5.5H17.5Z"};

const KIA_UVO = 'kia_uvo';
const US = 'ha_kia_hyundai';
const PLATFORMS = [KIA_UVO, US];

/*
 * slot: [domain, kia_uvo translation_key, kia_uvo entity-id suffix, ha_kia_hyundai entity-id suffix]
 * ha_kia_hyundai has no translation keys; its entity IDs are "<car name> <entity name>", slugified.
 * null means that integration doesn't provide the entity.
 */
const SLOTS = {
  battery:         ['sensor', 'ev_battery_percentage', 'ev_battery_level', 'ev_battery'],
  range:           ['sensor', 'ev_driving_range', 'ev_range', 'range_by_ev'],
  total_range:     ['sensor', 'total_driving_range', 'total_driving_range', 'range_total'],
  charging:        ['binary_sensor', 'ev_battery_is_charging', 'ev_battery_charge', 'charging'],
  plugged:         ['binary_sensor', 'ev_battery_is_plugged_in', 'ev_battery_plug', 'plugged_in'],
  charge_time:     ['sensor', 'ev_estimated_current_charge_duration', 'estimated_charge_duration', 'estimated_current_charge_duration'],
  charge_power:    ['sensor', 'ev_charging_power', 'ev_charging_power', null],
  limit_ac:        ['number', 'ev_charge_limits_ac', 'ac_charging_limit', 'ac_charging_limit'],
  limit_dc:        ['number', 'ev_charge_limits_dc', 'dc_charging_limit', 'dc_charging_limit'],
  lock:            ['lock', 'door_lock', 'door_lock', 'door_lock'],
  unlocked:        ['binary_sensor', 'is_locked', 'locked', 'locked'],
  climate_on:      ['binary_sensor', 'air_control_is_on', 'air_conditioner', 'hvac'],
  set_temp:        ['sensor', 'air_temperature', 'set_temperature', 'set_temperature'],
  defrost:         ['binary_sensor', 'defrost_is_on', 'defrost', 'defroster'],
  engine:          ['binary_sensor', 'engine_is_running', 'engine', 'engine'],
  aux_battery:     ['sensor', 'car_battery_percentage', 'car_battery_level', '12v_battery'],
  aux_fault:       ['binary_sensor', 'battery_auxiliary_fail_warning_is_on', '12v_battery_fault', null],
  outside_temp:    ['sensor', 'outside_temperature', 'outside_temperature', null],
  odometer:        ['sensor', 'odometer', 'odometer', 'odometer'],
  soh:             ['sensor', 'ev_battery_soh_percentage', 'ev_battery_state_of_health', null],
  tires:           ['binary_sensor', 'tire_pressure_all_warning_is_on', 'tire_pressure_all', 'tire_pressure_all'],
  smart_key:       ['binary_sensor', 'smart_key_battery_warning_is_on', 'smart_key_battery_warning', null],
  washer:          ['binary_sensor', 'washer_fluid_warning_is_on', 'washer_fluid_warning', null],
  brake_fluid:     ['binary_sensor', 'brake_fluid_warning_is_on', 'brake_fluid_warning', null],
  location:        ['device_tracker', 'location', 'location', 'location'],
  geocode:         ['sensor', 'geocode_name', 'geocoded_location', null],
  updated:         ['sensor', 'last_updated_at', 'last_updated_at', 'last_synced_to_cloud'],
  door_fl:         ['binary_sensor', 'front_left_door_is_open', 'front_left_door', 'door_front_left'],
  door_fr:         ['binary_sensor', 'front_right_door_is_open', 'front_right_door', 'door_front_right'],
  door_rl:         ['binary_sensor', 'back_left_door_is_open', 'back_left_door', 'door_rear_left'],
  door_rr:         ['binary_sensor', 'back_right_door_is_open', 'back_right_door', 'door_rear_right'],
  trunk:           ['binary_sensor', 'trunk_is_open', 'trunk', 'trunk'],
  hood:            ['binary_sensor', 'hood_is_open', 'hood', 'hood'],
  sunroof:         ['binary_sensor', 'sunroof_is_open', 'sunroof', null],
  charge_port:     ['binary_sensor', 'ev_charge_port_door_is_open', 'ev_charge_port', null],
  win_fl:          ['binary_sensor', 'front_left_window_is_open', 'front_left_window', null],
  win_fr:          ['binary_sensor', 'front_right_window_is_open', 'front_right_window', null],
  win_rl:          ['binary_sensor', 'back_left_window_is_open', 'back_left_window', null],
  win_rr:          ['binary_sensor', 'back_right_window_is_open', 'back_right_window', null],
  /* ha_kia_hyundai only: remote start/stop buttons and its "API Action In Progress" sensor */
  remote_start:    ['button', null, null, 'remote_start'],
  remote_stop:     ['button', null, null, 'remote_stop'],
  api_action:      ['sensor', null, null, 'api_action_in_progress'],
};

/* How long the "Tap to start" confirmation waits, and how long we show "Starting…" at most */
const CONFIRM_MS = 4000;
const PENDING_MS = 120000;

const OPENINGS = {
  door_fl: 'Driver door', door_fr: 'Passenger door', door_rl: 'Rear door', door_rr: 'Rear door',
  trunk: 'Liftgate', hood: 'Hood', sunroof: 'Sunroof',
  win_fl: 'Window', win_fr: 'Window', win_rl: 'Window', win_rr: 'Window',
};

const DEFAULT_CHIPS = ['alerts', 'remote', 'lock', 'climate', 'aux_battery', 'location', 'outside_temp', 'odometer', 'soh', 'updated'];

/* An original, stylised crossover — swap in a photo of your own car with `image:` */
const CAR_SVG = `
<svg viewBox="0 20 400 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ev-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#f5f3ef"/>
      <stop offset="1" stop-color="#d9d5ce"/>
    </linearGradient>
    <linearGradient id="ev-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3b4149"/>
      <stop offset=".5" stop-color="#1f2328"/>
      <stop offset="1" stop-color="#2c3138"/>
    </linearGradient>
    <linearGradient id="ev-rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e6e8ea"/>
      <stop offset="1" stop-color="#9ba0a6"/>
    </linearGradient>
    <linearGradient id="ev-beam" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#fff4dc" stop-opacity=".55"/>
      <stop offset="1" stop-color="#fff4dc" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="ev-pool-red" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ff3b2f" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/>
    </radialGradient>
    <filter id="ev-bloom" x="-50%" y="-200%" width="200%" height="500%">
      <feGaussianBlur stdDeviation="3.2"/>
    </filter>
    <radialGradient id="ev-shadow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".4"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <g id="ev-wheel">
      <circle r="31" fill="#1b1c1e"/>
      <circle r="28.6" fill="none" stroke="#2d2e31" stroke-width="2"/>
      <circle r="21.5" fill="url(#ev-rim)"/>
      <g fill="#7b8188">
        <path d="M0-19 L3.8-5 L-3.8-5Z"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(72)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(144)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(216)"/>
        <path d="M0-19 L3.8-5 L-3.8-5Z" transform="rotate(288)"/>
      </g>
      <circle r="21.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
      <circle r="4.8" fill="#2b2c2f"/>
    </g>
  </defs>
  <ellipse cx="202" cy="161" rx="188" ry="9" fill="url(#ev-shadow)"/>
  <path d="M34 128 C28 126 26 116 27 106 C28 98 34 93 44 91 L122 80 C132 78 140 74 148 68 L176 48
           C181 44.5 187 43 194 43 L330 41 C342 41 350 44 355 51 L372 78 C377 86 379 100 377 114
           C376 122 371 127 362 128 L340 128 A40 40 0 0 0 260 128 L138 128 A40 40 0 0 0 58 128
           L44 128 C39 128 36 128.5 34 128 Z"
        fill="url(#ev-body)" stroke="#000" stroke-opacity=".10" stroke-width="1"/>
  <path d="M156 70 L178 50.5 C183 47 188 46.5 195 46.5 L327 44.5 C337 44.5 343 47 347 53 L360 74
           C361.5 76.5 360 78 357 78 L160 78 C155 78 153 73 156 70 Z" fill="url(#ev-glass)"/>
  <path d="M186 50 L236 49 L216 77 L170 77 Z" fill="#fff" opacity=".07"/>
  <rect x="246" y="45.5" width="7" height="32.5" fill="#15171a"/>
  <rect x="314" y="44.5" width="6" height="33.5" fill="#15171a"/>
  <path d="M155 72 L170 69.5 C172 69.2 173.5 70.5 173.5 72.5 L173 76 L157 77.5 C155 77.6 154 76 154.5 74 Z" fill="#1d1f22"/>
  <path d="M50 100 L372 94" stroke="#000" stroke-opacity=".07" stroke-width="1.2" fill="none"/>
  <path d="M155 79 C151 96 150 110 152 122" stroke="#000" stroke-opacity=".14" fill="none"/>
  <path d="M249 79 L251 122" stroke="#000" stroke-opacity=".14" fill="none"/>
  <path d="M318 79 C318 86 319 90 321 93" stroke="#000" stroke-opacity=".14" fill="none"/>
  <rect x="192" y="86" width="18" height="3" rx="1.5" fill="#000" opacity=".16"/>
  <rect x="274" y="85.5" width="18" height="3" rx="1.5" fill="#000" opacity=".16"/>
  <path d="M138 128 L260 128 L260 120.5 L138 122.5 Z" fill="#2a2b2e"/>
  <path d="M56 128 A42 42 0 0 1 140 128" stroke="#2a2b2e" stroke-width="5" fill="none"/>
  <path d="M258 128 A42 42 0 0 1 342 128" stroke="#2a2b2e" stroke-width="5" fill="none"/>
  <path d="M29 116 C30 122 33 126 40 127.5 L58 128 L58 121 L31 118 Z" fill="#2a2b2e"/>
  <path d="M342 128 L362 128 C371 127 376 122 377 114 L342 120.5 Z" fill="#2a2b2e"/>
  <path d="M30 99 L58 94.5" stroke="#fffdf6" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M30 101.4 L58 96.9" stroke="#000" stroke-opacity=".16" stroke-width=".8" stroke-linecap="round"/>
  <path d="M366 70 L375 86" stroke="#8f2f28" stroke-width="3.2" stroke-linecap="round"/>
  <g class="lamp lamp-head">
    <path d="M30 95 L0 86 L0 116 L30 103 Z" fill="url(#ev-beam)"/>
    <path d="M30 99 L58 94.5" stroke="#fff3d6" stroke-width="7" stroke-linecap="round" filter="url(#ev-bloom)"/>
    <path d="M30 99 L58 94.5" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <g class="lamp lamp-tail">
    <ellipse cx="380" cy="80" rx="20" ry="16" fill="url(#ev-pool-red)"/>
    <path d="M366 70 L375 86" stroke="#ff3b2f" stroke-width="7" stroke-linecap="round" filter="url(#ev-bloom)"/>
    <path d="M366 70 L375 86" stroke="#ff5a48" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <use href="#ev-wheel" x="98" y="130"/>
  <use href="#ev-wheel" x="300" y="130"/>
</svg>`;

const css = String.raw;

const STYLES = css`
  :host {
    --ev-accent: #e8964a;
    --ev-low: #e0604c;
    --ev-warn: #e0604c;
    --ev-ok: #6fae7c;
    --ev-radius: var(--bubble-border-radius, 32px);
    --ev-bg: var(--bubble-main-background-color, var(--background-color-2, var(--secondary-background-color, #eceae6)));
    --ev-surface: var(--bubble-secondary-background-color, var(--card-background-color, var(--ha-card-background, #fff)));
    --ev-text: var(--primary-text-color, #1c1b1a);
    display: block;
  }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  ha-card, .card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    border-radius: var(--ev-radius);
    background: color-mix(in srgb, var(--ev-bg) 95%, var(--ev-accent));
    border: var(--bubble-border, none);
    box-shadow: var(--bubble-box-shadow, none);
    color: var(--ev-text);
    overflow: hidden;
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
    user-select: none;
    -webkit-user-select: none;
  }

  /* hero */
  .hero {
    position: relative;
    display: flex;
    align-items: stretch;
    min-height: 104px;
    cursor: pointer;
    border-radius: calc(var(--ev-radius) - 8px);
  }
  .hero-text {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    padding: 6px 0 4px 12px;
    min-width: 0;
    /* narrow fixed column sized for the range; a longer status line spills over the car */
    flex: 0 0 var(--ev-text-width, 108px);
  }
  .name {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .08em;
    text-transform: uppercase;
    opacity: .55;
    white-space: nowrap;
  }
  .range { display: flex; align-items: baseline; gap: 4px; line-height: 1; margin-top: 6px; }
  .range-val {
    font-size: 38px;
    font-weight: 300;
    letter-spacing: -.03em;
    font-variant-numeric: tabular-nums;
  }
  .range-unit { font-size: 14px; font-weight: 500; opacity: .6; }
  .status {
    display: flex; align-items: center; gap: 6px;
    margin-top: 3px;
    font-size: 12px; font-weight: 500;
    white-space: nowrap;
  }
  .status-text {
    opacity: .75;
    text-shadow: 0 0 4px var(--ev-bg), 0 0 8px var(--ev-bg), 0 0 12px var(--ev-bg);
  }
  .status { width: max-content; }
  .dot {
    position: relative;
    width: 8px; height: 8px; border-radius: 50%;
    background: color-mix(in srgb, var(--ev-text) 35%, transparent);
    flex: none;
  }
  .state-charging .dot, .state-plugged .dot, .state-climate .dot, .state-ready .dot { background: var(--ev-accent); }
  .state-charging .dot::after {
    content: ''; position: absolute; inset: -4px; border-radius: 50%;
    border: 2px solid var(--ev-accent);
    animation: ping 1.8s cubic-bezier(0, 0, .2, 1) infinite;
  }

  .car-wrap {
    position: relative;
    /* fixed share of the card, so the car never resizes with the status text */
    flex: 1 1 auto;
    min-width: 0;
    margin: -2px -4px -4px 4px;
  }
  .car {
    position: absolute; inset: 0;
    display: flex; align-items: flex-end; justify-content: flex-end;
  }
  .car-box { position: relative; width: 95%; max-width: 285px; }
  .car-box svg, .car-box img {
    display: block; width: 100%; height: auto;
    filter: drop-shadow(0 6px 10px rgba(60, 40, 20, .12));
  }
  /* headlight wash across the text, dark mode only */
  .hero-beam {
    position: absolute; inset: -8px 0 -8px -8px;
    z-index: 1; pointer-events: none;
    filter: blur(7px);
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity .6s ease;
  }
  .hero-beam i {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 95% 85% at var(--hx, 80%) var(--hy, 60%),
      rgba(255, 240, 212, .30), rgba(255, 238, 206, .12) 45%, rgba(255, 236, 200, 0) 80%);
    clip-path: polygon(var(--hx, 80%) calc(var(--hy, 60%) - 2px), 0 calc(var(--hy, 60%) - 78px),
      0 calc(var(--hy, 60%) + 60px), var(--hx, 80%) calc(var(--hy, 60%) + 3px));
  }
  .dark .hero-beam { opacity: 1; animation: lamp-on 1.3s ease-out both; }
  .hero-text .name, .hero-text .range, .hero-text .status-text { transition: text-shadow .8s ease, color .8s ease; }
  .dark .hero-text .range {
    color: #fff6e8;
    text-shadow: -3px -1px 2px rgba(0, 0, 0, .55), -9px -2px 8px rgba(0, 0, 0, .35);
  }
  .dark .hero-text .name { text-shadow: -2px -1px 2px rgba(0, 0, 0, .5), -6px -2px 6px rgba(0, 0, 0, .3); }
  .dark .hero-text .status-text { text-shadow: -2px -1px 2px rgba(0, 0, 0, .5), -6px -2px 6px rgba(0, 0, 0, .3), 0 0 8px var(--ev-bg), 0 0 14px var(--ev-bg); }

  /* car on the left, text on the right */
  .car-left .hero { flex-direction: row-reverse; }
  .car-left .hero-text { margin-top: -4px; padding: 0 12px 4px 0; align-items: flex-end; text-align: right; }
  .car-left .car-wrap { margin: -4px 4px -4px 2px; }
  .car-left { padding-top: 6px; }
  .car-left .hero { min-height: 98px; }
  .car-left .car { justify-content: flex-start; }
  .car-left .hero-beam { inset: -8px -8px -8px 0; }
  .car-left .hero-beam i {
    clip-path: polygon(var(--hx, 20%) calc(var(--hy, 60%) - 2px), 100% calc(var(--hy, 60%) - 78px),
      100% calc(var(--hy, 60%) + 60px), var(--hx, 20%) calc(var(--hy, 60%) + 3px));
  }
  .car-left.dark .hero-text .range { text-shadow: 3px -1px 2px rgba(0, 0, 0, .55), 9px -2px 8px rgba(0, 0, 0, .35); }
  .car-left.dark .hero-text .name { text-shadow: 2px -1px 2px rgba(0, 0, 0, .5), 6px -2px 6px rgba(0, 0, 0, .3); }
  .car-left.dark .hero-text .status-text { text-shadow: 2px -1px 2px rgba(0, 0, 0, .5), 6px -2px 6px rgba(0, 0, 0, .3), 0 0 8px var(--ev-bg), 0 0 14px var(--ev-bg); }

  .glow {
    position: absolute;
    left: 6%; right: 2%; bottom: -10%; height: 70%;
    background: radial-gradient(50% 50% at 50% 60%, color-mix(in srgb, var(--ev-accent) 55%, transparent), transparent 70%);
    opacity: 0;
    transition: opacity 1.2s ease;
    pointer-events: none;
  }
  .plugged .glow { opacity: .35; }
  .state-charging .glow { opacity: .8; animation: breathe 3.2s ease-in-out infinite; }
  .port {
    position: absolute;
    width: 10px; height: 10px; margin: -5px 0 0 -5px;
    border-radius: 50%;
    background: var(--ev-accent);
    box-shadow: 0 0 10px 2px color-mix(in srgb, var(--ev-accent) 70%, transparent);
    opacity: 0; transform: scale(.4);
    transition: opacity .6s ease, transform .6s ease;
    pointer-events: none;
  }
  .plugged .port { opacity: 1; transform: scale(1); }
  .car-box svg { overflow: visible; }
  .lamp { opacity: 0; transition: opacity .6s ease; }
  .lamp-dot {
    position: absolute;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .lamp-dot.head {
    width: var(--w, 8%); aspect-ratio: 3.6;
    border-radius: 50%;
    background: radial-gradient(closest-side, #fff 0%, #fdfaf2 45%, rgba(255, 243, 214, .55) 72%, transparent 100%);
    box-shadow: 0 0 10px 3px rgba(255, 243, 214, .6), 0 0 24px 8px rgba(255, 243, 214, .22);
  }
  .lamp-dot.tail {
    width: var(--w, 2.4%); aspect-ratio: .5;
    border-radius: 40%;
    background: radial-gradient(closest-side, #ffd6cf 0%, #ff4b3a 45%, rgba(255, 40, 28, .45) 75%, transparent 100%);
    box-shadow: 0 0 9px 3px rgba(255, 50, 36, .65), 0 0 22px 8px rgba(255, 40, 28, .25);
  }
  .beam {
    position: absolute; top: 50%; width: 520%; aspect-ratio: 2.4;
    background: linear-gradient(90deg, rgba(255, 244, 220, .5), rgba(255, 244, 220, 0) 85%);
    clip-path: polygon(0 42%, 100% 0, 100% 100%, 0 58%);
    filter: blur(3px);
  }
  .to-right .beam { left: 60%; transform: translateY(-40%); }
  .to-left .beam { right: 60%; transform: translateY(-40%) scaleX(-1); }
  .car-box.has-img::before {
    content: ''; position: absolute; left: 3%; right: 3%; bottom: -3%; height: 12%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, .4), transparent);
  }
  .car-box img { transition: filter 1s ease; }
  .dark .car-box img { filter: drop-shadow(0 6px 10px rgba(0, 0, 0, .25)) brightness(.84); }
  .dark .lamp { opacity: 1; animation: lamp-on 1.1s ease-out both; }
  .dark .lamp-tail, .dark .lamp-dot.tail { animation-delay: .25s; }
  .state-charging .port::after {
    content: ''; position: absolute; inset: -6px; border-radius: 50%;
    border: 2px solid var(--ev-accent);
    animation: ping 1.8s cubic-bezier(0, 0, .2, 1) infinite;
  }

  /* battery pill — the Bubble slider look */
  .pill {
    position: relative;
    display: flex; align-items: center;
    height: 50px;
    border-radius: 25px;
    background: var(--ev-surface);
    overflow: hidden;
    cursor: pointer;
  }
  .fill {
    position: absolute; inset: 0 auto 0 0;
    width: 50px;
    background: linear-gradient(90deg,
      color-mix(in srgb, var(--ev-fill, var(--ev-accent)) 42%, transparent),
      color-mix(in srgb, var(--ev-fill, var(--ev-accent)) 78%, transparent));
    border-radius: 0 25px 25px 0;
    transition: width 1.4s cubic-bezier(.2, .8, .2, 1), background .6s ease;
    overflow: hidden;
  }
  .low .fill { --ev-fill: var(--ev-low); }
  .shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(100deg, transparent 0%, transparent 35%,
      rgba(255, 255, 255, .55) 50%, transparent 65%, transparent 100%);
    background-size: 220% 100%;
    opacity: 0;
    mix-blend-mode: soft-light;
  }
  .state-charging .shimmer { opacity: 1; animation: sweep 2.4s linear infinite; }
  .fill::after {
    content: ''; position: absolute; top: 8px; bottom: 8px; right: 3px; width: 3px;
    border-radius: 2px;
    background: #fff;
    opacity: 0;
  }
  .state-charging .fill::after { animation: edge 1.6s ease-in-out infinite; }
  .limit {
    position: absolute; top: 12px; bottom: 12px; width: 2px; margin-left: -1px;
    border-radius: 1px;
    background: var(--ev-text);
    opacity: 0;
    transition: left 1s ease, opacity .4s ease;
  }
  .has-limit .limit { opacity: .22; }
  .state-charging.has-eta .limit { opacity: 0; }

  .icon-wrap {
    position: relative; z-index: 1;
    display: flex; align-items: center; justify-content: center;
    width: 38px; height: 38px; margin: 6px; flex: none;
    border-radius: 50%;
    background: var(--ev-surface);
  }
  .state-charging .icon-wrap { animation: halo 2.4s ease-out infinite; }
  .bat { width: 22px; height: 22px; overflow: visible; }
  .bat .shell { fill: none; stroke: var(--ev-text); stroke-opacity: .7; stroke-width: 1.6; }
  .bat .cap { fill: var(--ev-text); opacity: .7; }
  .bat .level { fill: var(--ev-accent); transition: y 1.2s ease, height 1.2s ease; }
  .low .bat .level { fill: var(--ev-low); }
  .bat .bolt { fill: var(--ev-text); opacity: 0; transition: opacity .4s ease; }
  .state-charging .bat .bolt { opacity: 1; }
  .state-charging .bat .level { animation: level-pulse 2.4s ease-in-out infinite; }

  .pill-text {
    position: relative; z-index: 1;
    display: flex; flex-direction: column; justify-content: center;
    min-width: 0; flex: 1 1 auto;
    margin-inline: 4px 8px;
    line-height: 18px;
  }
  .pct { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .pct small { font-size: 12px; font-weight: 600; opacity: .7; margin-left: 1px; }
  .sub { font-size: 12px; opacity: .72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .pill-right {
    position: relative; z-index: 1;
    display: none; flex-direction: column; align-items: flex-end; justify-content: center;
    margin-right: 16px; line-height: 16px; white-space: nowrap;
  }
  .state-charging .pill-right.has { display: flex; }
  .pill-right b { font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .pill-right span { font-size: 11px; opacity: .65; }

  /* chips — Bubble sub-buttons */
  .chips-scroll {
    position: relative;
    margin: 0 -8px;
    padding: 0 8px;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8px, #000 calc(100% - 22px), transparent);
            mask-image: linear-gradient(90deg, transparent 0, #000 8px, #000 calc(100% - 22px), transparent);
  }
  .chips-scroll::-webkit-scrollbar { display: none; }
  .chips-scroll.empty { display: none; }
  .chips { display: flex; gap: 6px; width: max-content; padding-right: 16px; }
  .chip {
    display: inline-flex; align-items: center; gap: 5px;
    height: 34px; padding: 0 12px 0 9px;
    border-radius: var(--bubble-sub-button-border-radius, 17px);
    background: var(--bubble-sub-button-background-color, var(--ev-surface));
    font-size: 12px; font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: background .4s ease, transform .15s ease;
    animation: chip-in .45s cubic-bezier(.2, .8, .2, 1) both;
  }
  .chip:active { transform: scale(.96); }
  .chip svg { width: 16px; height: 16px; fill: currentColor; opacity: .75; flex: none; }
  .chip .muted { font-weight: 500; opacity: .6; }
  .chip.warn { background: color-mix(in srgb, var(--ev-warn) 18%, var(--ev-surface)); }
  .chip.warn svg { fill: var(--ev-warn); opacity: 1; }
  .chip.active { background: color-mix(in srgb, var(--ev-accent) 24%, var(--ev-surface)); }
  .chip.active svg { fill: var(--ev-accent); opacity: 1; }
  .chip.stale { opacity: .7; }
  .chip.spin svg { animation: spin 1s linear infinite; }
  .chip.confirm { animation: chip-in .45s cubic-bezier(.2, .8, .2, 1) both, nudge 1s ease-in-out infinite; }

  .unavailable .hero, .unavailable .pill { opacity: .5; }
  .debug { font: 11px/1.35 ui-monospace, Menlo, monospace; padding: 4px 6px 8px; user-select: text; -webkit-user-select: text; overflow-x: auto; }
  .debug table { border-collapse: collapse; width: 100%; }
  .debug td { padding: 2px 8px 2px 0; white-space: nowrap; vertical-align: top; }
  .debug td.eid { opacity: .5; }
  .debug tr.unk td { opacity: .55; }
  .debug tr.miss td { color: var(--ev-warn); opacity: .8; }
  .dbg-head { opacity: .6; margin-bottom: 4px; }

  @keyframes ping { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(2.2); opacity: 0; } }
  @keyframes breathe { 0%, 100% { opacity: .55; transform: scaleX(.94); } 50% { opacity: .95; transform: scaleX(1.02); } }
  @keyframes sweep { from { background-position: 120% 0; } to { background-position: -120% 0; } }
  @keyframes edge { 0%, 100% { opacity: .15; } 50% { opacity: .85; } }
  @keyframes halo {
    0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ev-accent) 55%, transparent); }
    100% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--ev-accent) 0%, transparent); }
  }
  @keyframes level-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
  @keyframes chip-in { from { opacity: 0; transform: translateX(8px); } to { opacity: 1; transform: none; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes nudge { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ev-warn) 40%, transparent); } 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--ev-warn) 0%, transparent); } }
  @keyframes lamp-on { 0% { opacity: 0; } 12% { opacity: .9; } 18% { opacity: .15; } 30% { opacity: 1; } 100% { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name] || ''}"/></svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BAD = new Set(['unavailable', 'unknown', 'none', '']);

class Ioniq5Card extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._vals = {};
    this._raf = {};
    this._sig = null;
    this._chipSig = null;
  }

  static getStubConfig() { return {}; }

  static getConfigForm() {
    const labels = {
      device: 'Vehicle',
      name: 'Name',
      image: 'Car image (e.g. /local/ioniq5.png)',
      accent_color: 'Accent color',
      aux_battery_warning: 'Warn when 12V battery is below',
      chips: 'Chips (comma separated)',
      lights: 'Headlight & taillight',
      confirm_remote: 'Tap twice to start or stop climate',
      climate_temperature: 'Climate temperature (kia_uvo only)',
    };
    return {
      schema: [
        { name: 'device', selector: { device: { filter: PLATFORMS.map((integration) => ({ integration })) } } },
        { name: 'name', selector: { text: {} } },
        { name: 'image', selector: { text: {} } },
        { name: 'accent_color', selector: { text: {} } },
        { name: 'lights', selector: { select: { mode: 'dropdown', options: [
          { value: 'auto', label: 'On in dark mode' }, { value: 'on', label: 'Always on' }, { value: 'off', label: 'Off' }] } } },
        { name: 'aux_battery_warning', selector: { number: { min: 0, max: 100, mode: 'box', unit_of_measurement: '%' } } },
        { name: 'confirm_remote', selector: { boolean: {} } },
        { name: 'climate_temperature', selector: { number: { min: 16, max: 85, step: 0.5, mode: 'box' } } },
      ],
      computeLabel: (s) => labels[s.name] || s.name,
    };
  }

  setConfig(config) {
    this._config = { aux_battery_warning: 60, confirm_remote: true, ...(config || {}) };
    this._map = null;
    this._sig = null;
    this._chipSig = null;
    if (this.shadowRoot.firstChild) this._build();
    if (this._hass) this.hass = this._hass;
  }

  getCardSize() { return 4; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    this._tick = setInterval(() => { this._chipSig = null; this._sig = null; if (this._hass) this.hass = this._hass; }, 60000);
  }
  disconnectedCallback() {
    clearInterval(this._tick);
    clearTimeout(this._confirmTimer);
    clearTimeout(this._pendTimer);
    if (this._ro) this._ro.disconnect();
  }

  /* where the headlamp sits inside the hero, so the beam can start there */
  _placeBeam() {
    const hero = this.shadowRoot.querySelector('.hero');
    const lamp = this.shadowRoot.querySelector('.lamp-head path:nth-child(3), .lamp-dot.head');
    if (!hero || !lamp) return;
    const h = hero.getBoundingClientRect();
    const l = lamp.getBoundingClientRect();
    if (!h.width || !l.width) return;
    const facingRight = this._config.car_position === 'left';
    const x = l.left + l.width * (facingRight ? .75 : .25) - h.left + (facingRight ? 0 : 8);
    const y = l.top + l.height / 2 - h.top + 8;
    hero.style.setProperty('--hx', `${x.toFixed(1)}px`);
    hero.style.setProperty('--hy', `${y.toFixed(1)}px`);
  }

  /* ---------- entity discovery ---------- */

  _discover(hass) {
    const cfg = this._config;
    const regs = hass.entities ? Object.values(hass.entities).filter((e) => PLATFORMS.includes(e.platform)) : [];
    const isBattery = (e) => e.entity_id.startsWith('sensor.') && (e.platform === KIA_UVO
      ? e.translation_key === 'ev_battery_percentage'
      : e.entity_id.endsWith('_ev_battery'));
    let deviceId = cfg.device;
    if (!deviceId) {
      const b = regs.find(isBattery);
      deviceId = b && b.device_id;
    }
    const mine = deviceId ? regs.filter((e) => e.device_id === deviceId) : regs;

    // Which integration this car comes from. Without the entity registry, guess from entity IDs.
    let platform = cfg.integration || ((mine.find(isBattery) || mine[0] || {}).platform);
    if (!platform) {
      const ids = Object.keys(hass.states);
      platform = !ids.some((id) => /^sensor\..+_ev_battery_level$/.test(id)) &&
        ids.some((id) => /^sensor\..+_ev_battery$/.test(id)) ? US : KIA_UVO;
    }
    const us = platform === US;

    const byKey = {};
    if (!us) for (const e of mine) if (e.translation_key) byKey[`${e.entity_id.split('.')[0]}:${e.translation_key}`] = e.entity_id;

    let prefix = cfg.prefix;
    if (!prefix) {
      const re = us ? /^sensor\.(.+)_ev_battery$/ : /^sensor\.(.+)_ev_battery_level$/;
      const reg = mine.find(isBattery);
      const bid = (us ? reg && reg.entity_id : byKey['sensor:ev_battery_percentage']) ||
        Object.keys(hass.states).find((id) => re.test(id));
      const m = bid && bid.match(re);
      if (m) prefix = m[1];
    }

    const mineIds = mine.map((e) => e.entity_id);
    const map = {};
    for (const [slot, [dom, tk, suffix, usSuffix]] of Object.entries(SLOTS)) {
      const sfx = us ? usSuffix : suffix;
      const guess = prefix && sfx ? `${dom}.${prefix}_${sfx}` : null;
      let id = (cfg.entities && cfg.entities[slot]) || (!us && tk && byKey[`${dom}:${tk}`]) ||
        (guess && hass.states[guess] ? guess : null);
      // ha_kia_hyundai: if the car's entities were renamed with a different prefix, match the end of the ID
      if (!id && us && sfx) id = mineIds.find((x) => x.startsWith(`${dom}.`) && x.endsWith(`_${sfx}`));
      map[slot] = id || null;
    }
    if (!deviceId && map.battery && hass.entities && hass.entities[map.battery]) deviceId = hass.entities[map.battery].device_id;
    const dev = deviceId && hass.devices ? hass.devices[deviceId] : null;
    this._platform = platform;
    this._deviceId = deviceId;
    this._deviceName = dev ? (dev.name_by_user || dev.name) : null;
    this._map = map;
  }

  /* ---------- state helpers ---------- */

  _s(slot) { const id = this._map[slot]; return id ? this._hass.states[id] : undefined; }
  _ok(s) { return !!s && !BAD.has(String(s.state).toLowerCase()); }
  _num(slot) { const s = this._s(slot); if (!this._ok(s)) return null; const n = parseFloat(s.state); return Number.isFinite(n) ? n : null; }
  _on(slot) { const s = this._s(slot); return this._ok(s) ? s.state === 'on' : null; }
  _unit(slot) { const s = this._s(slot); return (s && s.attributes.unit_of_measurement) || ''; }
  _lang() { return (this._hass.locale && this._hass.locale.language) || this._hass.language || navigator.language; }
  _fmt(n, digits = 0) { return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: digits }).format(n); }

  _minutes(slot) {
    const n = this._num(slot);
    if (n == null) return null;
    const u = this._unit(slot);
    if (u === 'h') return n * 60;
    if (u === 's') return n / 60;
    if (u === 'd') return n * 1440;
    return n;
  }
  _dur(min) {
    const m = Math.max(0, Math.round(min));
    const h = Math.floor(m / 60);
    return h ? `${h}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`;
  }
  _ago(iso) {
    const t = Date.parse(iso);
    if (!Number.isFinite(t)) return null;
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return { text: 'now', min: 0 };
    if (m < 60) return { text: `${m}m ago`, min: m };
    if (m < 1440) return { text: `${Math.round(m / 60)}h ago`, min: m };
    return { text: `${Math.round(m / 1440)}d ago`, min: m };
  }

  /* ---------- DOM ---------- */

  _build() {
    const c = this._config;
    const img = c.image
      ? `<img src="${esc(c.image)}" alt="" draggable="false">`
      : CAR_SVG;
    // "x y [width]" — several lamps may be given, separated by commas
    const pairs = (v) => String(v || '').split(',').map((x) => x.trim().split(/\s+/)).filter((x) => x.length >= 2);
    const lampDot = (k, [x, y, w]) =>
      `<div class="lamp lamp-dot ${k} ${parseFloat(x) > 50 ? 'to-right' : 'to-left'}" ` +
      `style="left:${esc(x)};top:${esc(y)}${w ? `;--w:${esc(w)}` : ''}">${k === 'head' ? '<i class="beam"></i>' : ''}</div>`;
    const lampDots = !c.image ? '' :
      pairs(c.headlight_position).map((p) => lampDot('head', p)).join('') +
      pairs(c.taillight_position).map((p) => lampDot('tail', p)).join('');
    const port = (c.charge_port_position || (c.image ? '' : '88% 54%')).split(/\s+/);
    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card class="card${c.car_position === 'left' ? ' car-left' : ''}">
        <div class="hero" data-act="hero">
          <div class="hero-beam"><i></i></div>
          <div class="hero-text">
            <div class="name"></div>
            <div class="status"><span class="dot"></span><span class="status-text"></span></div>
            <div class="range"><span class="range-val">–</span><span class="range-unit"></span></div>
          </div>
          <div class="car-wrap">
            <div class="glow"></div>
            <div class="car"><div class="car-box${c.image ? ' has-img' : ''}">${img}
              ${port.length === 2 ? `<div class="port" style="left:${esc(port[0])};top:${esc(port[1])}"></div>` : ''}
              ${lampDots}
            </div></div>
          </div>
        </div>
        <div class="pill" data-act="battery">
          <div class="fill"><div class="shimmer"></div></div>
          <div class="limit"></div>
          <div class="icon-wrap">
            <svg class="bat" viewBox="0 0 24 24">
              <rect class="cap" x="9" y="1.6" width="6" height="2.4" rx="1"/>
              <rect class="shell" x="5.8" y="3.8" width="12.4" height="18.4" rx="3"/>
              <rect class="level" x="8" y="20" width="8" height="0" rx="1.4"/>
              <path class="bolt" d="M12.9 7.2 L9 13.4 H11.6 L10.9 18.6 L15 12 H12.3 Z" stroke="var(--ev-surface)" stroke-width="1.1" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="pill-text">
            <div class="pct"><span class="pct-val">–</span><small>%</small></div>
            <div class="sub"></div>
          </div>
          <div class="pill-right"><b class="eta"></b><span class="eta-label"></span></div>
        </div>
        <div class="chips-scroll"><div class="chips"></div></div>
        ${c.debug ? '<div class="debug"></div>' : ''}
      </ha-card>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    this._el = {
      card: $('.card'), name: $('.name'), range: $('.range-val'), rangeUnit: $('.range-unit'),
      status: $('.status-text'), fill: $('.fill'), limit: $('.limit'), level: $('.level'),
      pct: $('.pct-val'), sub: $('.sub'), right: $('.pill-right'), eta: $('.eta'), etaLabel: $('.eta-label'),
      chips: $('.chips'), chipsScroll: $('.chips-scroll'), debug: $('.debug'),
    };
    if (c.accent_color) this.style.setProperty('--ev-accent', c.accent_color);
    else this.style.removeProperty('--ev-accent');

    this.shadowRoot.addEventListener('click', (ev) => {
      const t = ev.composedPath().find((n) => n.dataset && n.dataset.act);
      if (!t) return;
      const act = t.dataset.act;
      if (act === 'refresh') return this._refresh(t);
      if (act === 'remote') return this._remote();
      if (act === 'hero') return this._moreInfo(this._map.location || this._map.battery);
      if (act === 'battery') return this._moreInfo(this._map.battery);
      if (act === 'entity') return this._moreInfo(t.dataset.entity);
    });
    this._vals = {};
    if (this._ro) this._ro.disconnect();
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(() => this._placeBeam());
      this._ro.observe(this.shadowRoot.querySelector('.hero'));
    }
    requestAnimationFrame(() => this._placeBeam());
  }

  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  _haptic(kind = 'light') {
    this.dispatchEvent(new CustomEvent('haptic', { detail: kind, bubbles: true, composed: true }));
  }

  _refresh(chip) {
    if (!this._hass) return;
    const us = this._platform === US;
    if (us ? !this._map.battery : !this._deviceId) return this._moreInfo(this._map.updated);
    this._haptic();
    chip.classList.add('spin');
    // Both calls only re-read the status Hyundai/Kia already has in the cloud; neither wakes the car.
    //  - kia_uvo: `update` (never `force_update`)
    //  - ha_kia_hyundai: refreshing any of its entities re-polls the cached status
    //    (never its "Request Wake Up from Car" button)
    const call = us
      ? this._hass.callService('homeassistant', 'update_entity', { entity_id: this._map.battery })
      : this._hass.callService(KIA_UVO, 'update', { device_id: this._deviceId });
    call.catch(() => {})
      .finally(() => setTimeout(() => chip.classList.remove('spin'), 900));
  }

  /* ---------- remote climate ---------- */

  _canRemote() {
    const h = this._hass;
    if (!h) return false;
    if (this._platform === US) return !!this._map.remote_start;
    // kia_uvo: only if the integration offers the service (hass.services is missing in some test harnesses)
    return !!this._deviceId && (!h.services || !!(h.services[KIA_UVO] && h.services[KIA_UVO].start_climate));
  }

  /* Text for a remote command that's still running, or null */
  _busy() {
    const p = this._pending;
    if (p) {
      const on = this._on('climate_on') === true;
      if (on === p.want || Date.now() > p.until) {
        this._pending = null;
        clearTimeout(this._pendTimer);
      } else return p.want ? 'Starting…' : 'Stopping…';
    }
    // ha_kia_hyundai reports its own in-flight commands ("None" when idle, which _ok treats as empty)
    if (this._ok(this._s('api_action'))) return 'Working…';
    return null;
  }

  _remote() {
    if (!this._canRemote() || this._busy()) return;
    const on = this._on('climate_on') === true;
    if (this._config.confirm_remote !== false && !this._confirm) {
      this._confirm = true;
      this._haptic('warning');
      clearTimeout(this._confirmTimer);
      this._confirmTimer = setTimeout(() => { this._confirm = false; this._renderChips(); }, CONFIRM_MS);
      return this._renderChips();
    }
    this._confirm = false;
    clearTimeout(this._confirmTimer);
    this._haptic('success');
    const want = !on;
    this._pending = { want, until: Date.now() + PENDING_MS };
    clearTimeout(this._pendTimer);
    this._pendTimer = setTimeout(() => this._renderChips(), PENDING_MS + 500);
    this._renderChips();
    this._callRemote(want).catch((err) => {
      this._pending = null;
      this._renderChips();
      // Home Assistant shows its own toast for failed service calls; this covers our own errors.
      if (err && err.cardMessage) {
        this.dispatchEvent(new CustomEvent('hass-notification',
          { detail: { message: err.cardMessage }, bubbles: true, composed: true }));
      }
    });
  }

  _callRemote(start) {
    const h = this._hass;
    if (this._platform === US) {
      // The integration's own buttons use the climate settings chosen on its device page
      // (temperature, defrost, seat and steering-wheel heat).
      const id = start ? this._map.remote_start : this._map.remote_stop;
      if (!id) return Promise.reject(Object.assign(new Error(), { cardMessage: 'Remote start button not found for this car' }));
      return h.callService('button', 'press', { entity_id: id });
    }
    if (!start) return h.callService(KIA_UVO, 'stop_climate', { device_id: this._deviceId });
    const cfg = this._config;
    return h.callService(KIA_UVO, 'start_climate', {
      device_id: this._deviceId,
      climate: true,
      temperature: this._climateTemp(),
      heating: false,
      defrost: !!cfg.climate_defrost,
      duration: cfg.climate_duration ?? 10,
    });
  }

  _climateTemp() {
    const t = parseFloat(this._config.climate_temperature);
    if (Number.isFinite(t)) return t;
    const set = this._num('set_temp');
    if (set != null) return set;
    const unit = this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature;
    return unit === '°F' ? 72 : 21;
  }

  _tween(key, el, to, digits = 0) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (to == null) { el.textContent = '–'; this._vals[key] = null; return; }
    const from = this._vals[key];
    this._vals[key] = to;
    cancelAnimationFrame(this._raf[key]);
    if (reduce || from === to) { el.textContent = this._fmt(to, digits); return; }
    const start = from == null ? 0 : from;
    const t0 = performance.now();
    const d = from == null ? 1100 : 800;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / d);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = this._fmt(start + (to - start) * e, digits);
      if (p < 1) this._raf[key] = requestAnimationFrame(step);
    };
    this._raf[key] = requestAnimationFrame(step);
  }

  /* ---------- update ---------- */

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    if (!this._el) this._build();
    if (!this._map || this._entCount !== Object.keys(hass.entities || hass.states).length) {
      this._entCount = Object.keys(hass.entities || hass.states).length;
      this._discover(hass);
    }
    const ids = Object.values(this._map).filter(Boolean);
    const sig = ids.map((id) => hass.states[id]).concat(hass.locale, hass.themes && hass.themes.darkMode);
    if (this._sig && sig.length === this._sig.length && sig.every((s, i) => s === this._sig[i])) return;
    this._sig = sig;
    this._render();
  }

  _render() {
    const el = this._el;
    const cfg = this._config;
    const soc = this._num('battery');
    const range = this._num('range') ?? this._num('total_range');
    const charging = this._on('charging') === true;
    const plugged = this._on('plugged') === true || charging;
    const ready = this._on('engine') === true;
    const climate = this._on('climate_on') === true;
    const power = this._num('charge_power');
    const isDc = power != null && power > 25;
    const limit = this._num(isDc ? 'limit_dc' : 'limit_ac') ?? this._num('limit_ac');
    const left = this._minutes('charge_time');

    let state = 'parked';
    if (charging) state = 'charging';
    else if (ready) state = 'ready';
    else if (climate) state = 'climate';
    else if (plugged) state = 'plugged';

    const card = el.card;
    card.className = `card state-${state}` + (cfg.car_position === 'left' ? ' car-left' : '') + (plugged ? ' plugged' : '') + (this._isDark() ? ' dark' : '') +
      (soc != null && soc <= 20 ? ' low' : '') +
      (limit != null ? ' has-limit' : '') +
      (soc == null && range == null ? ' unavailable' : '');

    el.name.textContent = cfg.name || this._deviceName || 'Ioniq 5';
    this._tween('range', el.range, range);
    el.rangeUnit.textContent = range != null ? (this._unit('range') || this._unit('total_range') || 'mi') : '';

    /* status line */
    let status;
    if (state === 'charging') {
      status = power != null && power > 0 ? `${isDc ? 'Fast charging' : 'Charging'} · ${this._fmt(power, 1)} kW` : 'Charging';
    } else if (state === 'ready') status = 'Ready';
    else if (state === 'climate') {
      const t = this._num('set_temp');
      status = t != null ? `Climate on · ${this._fmt(t)}°` : 'Climate on';
    } else if (state === 'plugged') {
      status = limit != null && soc != null && soc >= limit ? 'Charge complete' : 'Plugged in';
    } else {
      const where = this._where();
      status = where ? `Parked · ${where}` : 'Parked';
    }
    if (soc == null && range == null) status = 'Waiting for Bluelink…';
    el.status.textContent = status;

    /* battery pill */
    const pct = soc == null ? 0 : Math.max(0, Math.min(100, soc));
    const track = (p) => `calc(50px + (100% - 50px) * ${p / 100})`;
    requestAnimationFrame(() => { el.fill.style.width = track(pct); });
    el.limit.style.left = track(limit ?? 100);
    const h = 15.4 * pct / 100;
    el.level.setAttribute('height', h.toFixed(2));
    el.level.setAttribute('y', (20.6 - h).toFixed(2));
    this._tween('soc', el.pct, soc);

    let sub = '';
    if (charging) {
      if (limit != null && left != null && left > 0) {
        const eta = new Date(Date.now() + left * 60000)
          .toLocaleTimeString(this._lang(), { hour: 'numeric', minute: '2-digit' });
        sub = `To ${this._fmt(limit)}% by ${eta}`;
      } else if (limit != null) sub = `Charging to ${this._fmt(limit)}%`;
      else sub = 'Charging';
    } else if (plugged) {
      sub = limit != null ? `Plugged in · limit ${this._fmt(limit)}%` : 'Plugged in';
    } else if (limit != null) {
      sub = `Charge limit ${this._fmt(limit)}%`;
    } else if (soc && range) {
      sub = `≈ ${this._fmt(range / soc * 100)} ${el.rangeUnit.textContent} at 100%`;
    } else sub = 'Battery';
    el.sub.textContent = sub;

    if (charging && left != null && left > 0) {
      el.right.classList.add('has');
      card.classList.add('has-eta');
      el.eta.textContent = this._dur(left);
      el.etaLabel.textContent = 'remaining';
    } else el.right.classList.remove('has');

    this._renderChips({ plugged });
  }

  _isDark() {
    const mode = this._config.lights || 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    const t = this._hass && this._hass.themes;
    if (t && typeof t.darkMode === 'boolean') return t.darkMode;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  _where() {
    const loc = this._s('location');
    const geo = this._s('geocode');
    if (this._ok(loc)) {
      if (loc.state === 'home') return 'Home';
      if (loc.state !== 'not_home') {
        const zone = this._hass.states[`zone.${loc.state}`];
        return (zone && zone.attributes.friendly_name) || loc.state.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
      }
    }
    if (this._ok(geo)) return String(geo.state).split(',')[0];
    return this._ok(loc) ? 'Away' : null;
  }

  _chipModel({ plugged }) {
    const chips = [];
    const cfg = this._config;
    const order = Array.isArray(cfg.chips) ? cfg.chips
      : typeof cfg.chips === 'string' ? cfg.chips.split(',').map((s) => s.trim()) : DEFAULT_CHIPS;

    const add = (o) => chips.push(o);
    for (const id of order) {
      switch (id) {
        case 'alerts': {
          const open = Object.keys(OPENINGS).filter((k) => this._on(k) === true);
          if (this._on('charge_port') === true && !plugged) open.push('charge_port');
          if (open.length) {
            const label = open.length === 1
              ? `${open[0] === 'charge_port' ? 'Charge port' : OPENINGS[open[0]]} open`
              : `${open.length} open`;
            add({ icon: open[0] === 'trunk' ? 'carBack' : 'carDoor', text: label, cls: 'warn', entity: this._map[open[0]] });
          }
          if (this._on('tires') === true) add({ icon: 'carTireAlert', text: 'Tire pressure', cls: 'warn', entity: this._map.tires });
          if (cfg.show_ok) {
            const doorKeys = Object.keys(OPENINGS).filter((k) => this._on(k) != null);
            if (!open.length && doorKeys.length) add({ icon: 'carDoor', text: 'All closed', entity: this._map[doorKeys[0]] });
            if (this._on('tires') === false) add({ icon: 'carTireAlert', text: 'Tires OK', entity: this._map.tires });
          }
          if (this._on('smart_key') === true) add({ icon: 'keyAlert', text: 'Key fob battery', cls: 'warn', entity: this._map.smart_key });
          if (this._on('washer') === true) add({ icon: 'wiperWash', text: 'Washer fluid', cls: 'warn', entity: this._map.washer });
          if (this._on('brake_fluid') === true) add({ icon: 'carBrakeAlert', text: 'Brake fluid', cls: 'warn', entity: this._map.brake_fluid });
          break;
        }
        case 'lock': {
          const l = this._s('lock');
          let locked = null;
          if (this._ok(l)) locked = l.state === 'locked' ? true : l.state === 'unlocked' || l.state === 'open' ? false : null;
          if (locked == null) { const u = this._on('unlocked'); if (u != null) locked = !u; }
          if (locked != null) {
            add({ icon: locked ? 'lock' : 'lockOpenVariant', text: locked ? 'Locked' : 'Unlocked',
              cls: locked ? '' : 'warn', entity: this._map.lock || this._map.unlocked });
          }
          break;
        }
        case 'remote': {
          if (!this._canRemote()) break;
          const on = this._on('climate_on') === true;
          const t = this._num('set_temp');
          const busy = this._busy();
          if (busy) add({ icon: 'refresh', text: busy, cls: 'active spin', act: 'none' });
          else if (this._confirm) add({ icon: on ? 'carOff' : 'carKey', text: on ? 'Tap to stop' : 'Tap to start', cls: 'warn confirm', act: 'remote' });
          else if (on) add({ icon: 'carOff', text: t != null ? `Climate ${this._fmt(t)}° · Stop` : 'Stop climate', cls: 'active', act: 'remote' });
          else add({ icon: 'carKey', text: 'Start climate', act: 'remote' });
          break;
        }
        case 'climate': {
          // The remote chip already shows "Climate 72° · Stop" while it's running
          const remoteShown = order.includes('remote') && this._canRemote();
          if (this._on('climate_on') === true && !remoteShown) {
            const t = this._num('set_temp');
            add({ icon: 'fan', text: t != null ? `Climate ${this._fmt(t)}°` : 'Climate on', cls: 'active',
              entity: this._map.climate_on });
          }
          if (this._on('defrost') === true) add({ icon: 'carDefrostFront', text: 'Defrost', cls: 'active', entity: this._map.defrost });
          break;
        }
        case 'aux_battery': {
          const v = this._num('aux_battery');
          const fault = this._on('aux_fault') === true;
          if (fault) add({ icon: 'carBattery', text: v != null ? `12V ${this._fmt(v)}%` : '12V fault', cls: 'warn', entity: this._map.aux_fault });
          else if (v != null) add({ icon: 'carBattery', text: `12V ${this._fmt(v)}%`,
            cls: v < (cfg.aux_battery_warning ?? 60) ? 'warn' : '', entity: this._map.aux_battery });
          break;
        }
        case 'location': {
          const w = this._where();
          if (w) add({ icon: w === 'Home' ? 'home' : 'mapMarker', text: w, entity: this._map.location || this._map.geocode });
          break;
        }
        case 'outside_temp': {
          const t = this._num('outside_temp');
          if (t != null) add({ icon: 'thermometer', text: `${this._fmt(t)}°`, entity: this._map.outside_temp });
          break;
        }
        case 'odometer': {
          const o = this._num('odometer');
          if (o != null) add({ icon: 'counter', text: `${this._fmt(o)} <span class="muted">${esc(this._unit('odometer'))}</span>`, html: true, entity: this._map.odometer });
          break;
        }
        case 'soh': {
          const h = this._num('soh');
          if (h != null) add({ icon: 'heartPulse', text: `Health ${this._fmt(h)}%`, entity: this._map.soh });
          else if (cfg.show_ok && this._map.soh) add({ icon: 'heartPulse', text: 'Health –', cls: 'stale', entity: this._map.soh });
          break;
        }
        case 'updated': {
          const u = this._s('updated');
          const a = this._ok(u) ? this._ago(u.state) : null;
          if (a) add({ icon: a.min > 720 ? 'clockOutline' : 'refresh', text: a.text, cls: a.min > 720 ? 'stale' : '', act: 'refresh' });
          break;
        }
        default: break;
      }
    }
    return chips;
  }

  _renderDebug() {
    if (!this._el.debug) return;
    const rows = Object.keys(SLOTS).map((slot) => {
      const id = this._map[slot];
      const st = id ? this._hass.states[id] : null;
      const val = !id ? 'no entity found' : !st ? 'not in hass.states (disabled?)' :
        `${st.state}${st.attributes.unit_of_measurement ? ' ' + st.attributes.unit_of_measurement : ''}`;
      const cls = !id || !st ? 'miss' : BAD.has(String(st.state).toLowerCase()) ? 'unk' : 'ok';
      return `<tr class="${cls}"><td>${slot}</td><td>${esc(val)}</td><td class="eid">${esc(id || '')}</td></tr>`;
    }).join('');
    this._el.debug.innerHTML = `<div class="dbg-head">Integration: ${esc(this._platform || '?')} · vehicle device: ${esc(this._deviceId || 'not found')} — red: no entity · grey: unknown/unavailable</div><table>${rows}</table>`;
  }

  _renderChips(ctx = this._ctx) {
    if (!ctx || !this._el) return;
    this._ctx = ctx;
    this._renderDebug();
    const chips = this._chipModel(ctx);
    const sig = JSON.stringify(chips);
    if (sig === this._chipSig) return;
    const first = this._chipSig == null;
    this._chipSig = sig;
    this._el.chipsScroll.classList.toggle('empty', chips.length === 0);
    this._el.chips.innerHTML = chips.map((c, i) => `
      <div class="chip ${c.cls || ''}" data-act="${c.act || 'entity'}" data-entity="${esc(c.entity || '')}"
           style="animation-delay:${first ? i * 45 : 0}ms${first ? '' : String(c.cls).includes('confirm') ? ';animation:nudge 1s ease-in-out infinite' : ';animation:none'}">
        ${icon(c.icon)}<span>${c.html ? c.text : esc(c.text)}</span>
      </div>`).join('');
  }
}

if (!customElements.get('ioniq5-card')) customElements.define('ioniq5-card', Ioniq5Card);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'ioniq5-card')) {
  window.customCards.push({
    type: 'ioniq5-card',
    name: 'Ioniq 5 Card',
    description: 'Compact Bubble-style EV status card for Hyundai / Kia (kia_uvo, or ha_kia_hyundai for US cars), with remote climate start.',
    preview: true,
    documentationURL: 'https://github.com/KScheid/ioniq5-card',
  });
}

console.info(`%c IONIQ5-CARD %c v${IONIQ5_CARD_VERSION} `,
  'background:#e8964a;color:#fff;border-radius:4px 0 0 4px;padding:2px 4px',
  'background:#2b2a28;color:#fff;border-radius:0 4px 4px 0;padding:2px 4px');
