import { describe, expect, it } from "vitest";
import { isChristmas, isSnowSeason } from "./Snow";

// 2026.12.03 : 처음 화면 눈은 12월 한 달만
describe("isSnowSeason", () => {
	it("12월 1일 · 31일은 눈", () => {
		expect(isSnowSeason(new Date(2026, 11, 1))).toBe(true);
		expect(isSnowSeason(new Date(2026, 11, 31, 23, 59))).toBe(true);
	});
	it("11월 · 1월은 아니다", () => {
		expect(isSnowSeason(new Date(2026, 10, 30))).toBe(false);
		expect(isSnowSeason(new Date(2027, 0, 1))).toBe(false);
	});
});

// 2026.12.09 : 덱코 산타 모자는 12월 21일 ~ 25일만
describe("isChristmas", () => {
	it("12월 21일 0시 · 25일 23시 59분은 크리스마스", () => {
		expect(isChristmas(new Date(2026, 11, 21, 0, 0))).toBe(true);
		expect(isChristmas(new Date(2026, 11, 25, 23, 59))).toBe(true);
	});
	it("20일 · 26일 · 다른 달 25일은 아니다", () => {
		expect(isChristmas(new Date(2026, 11, 20, 23, 59))).toBe(false);
		expect(isChristmas(new Date(2026, 11, 26))).toBe(false);
		expect(isChristmas(new Date(2026, 10, 25))).toBe(false);
	});
});
