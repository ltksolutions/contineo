/**
 * fileStoreContentType.test.ts — typ súboru sa číta z oboch tvarov záznamu.
 *
 * **Prečo tento test existuje.** Ovládač MongoDB 7 prestal zapisovať
 * `contentType` na vrchnú úroveň záznamu GridFS. Nové súbory ho nesú
 * v metadátach, staršie na vrchnej úrovni a neprepisujú sa. Keby čítanie
 * poznalo len jeden tvar, druhá polovica súborov by ticho dostala
 * `application/octet-stream`.
 */
import { describe, it, expect } from "vitest"
import { contentTypeOf } from "../src/lib/fileStore"

describe("contentTypeOf", () => {
  it("nový súbor: typ je v metadátach", () => {
    expect(contentTypeOf({ metadata: { contentType: "application/pdf" } })).toBe("application/pdf")
  })

  it("starší súbor: typ je na vrchnej úrovni záznamu", () => {
    const legacy = { contentType: "video/mp4", metadata: { companyCode: "sfz" } }
    expect(contentTypeOf(legacy)).toBe("video/mp4")
  })

  it("metadáta majú prednosť pred vrchnou úrovňou", () => {
    const both = { contentType: "application/octet-stream", metadata: { contentType: "image/png" } }
    expect(contentTypeOf(both)).toBe("image/png")
  })

  it("bez typu, s prázdnym alebo netextovým typom vráti všeobecný", () => {
    expect(contentTypeOf({})).toBe("application/octet-stream")
    expect(contentTypeOf({ metadata: { contentType: "" } })).toBe("application/octet-stream")
    expect(contentTypeOf({ metadata: { contentType: 7 } })).toBe("application/octet-stream")
  })
})
