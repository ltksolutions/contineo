/**
 * pdfThumb.test.ts — náhľad strany PDF na serveri: strana sa vykreslí
 * a drobnosť v dokumente, ktorú pdf.js sám obíde, nejde do logov.
 */
import { afterEach, describe, expect, it, vi } from "vitest"
import { PDFDocument } from "pdf-lib"
import { pdfPageCount, renderPdfPage } from "../src/lib/pdfThumb"

/** PDF s chybným odkazom na tabuľku objektov — pdf.js ho opraví, ale štandardne na to upozorní. */
async function pdfWithBrokenXref(): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.addPage([300, 400]).drawRectangle({ x: 50, y: 50, width: 200, height: 300 })
  const source = Buffer.from(await doc.save({ useObjectStreams: false })).toString("latin1")
  return new Uint8Array(Buffer.from(source.replace(/startxref\s+\d+/, "startxref\n7"), "latin1"))
}

afterEach(() => vi.restoreAllMocks())

describe("pdfThumb", () => {
  it("opraviteľnú chybu v PDF nezapíše do logov a stranu vykreslí", async () => {
    const pdf = await pdfWithBrokenXref()
    const logged = [vi.spyOn(console, "log"), vi.spyOn(console, "warn"), vi.spyOn(console, "error")]
    logged.forEach(spy => spy.mockImplementation(() => {}))

    const image = await renderPdfPage(pdf.slice(), 1)

    expect(image?.subarray(1, 4).toString("latin1")).toBe("PNG")
    expect(logged.flatMap(spy => spy.mock.calls)).toEqual([])
  })

  it("strana mimo rozsahu je `null`, počet strán sedí", async () => {
    const pdf = await pdfWithBrokenXref()
    expect(await renderPdfPage(pdf.slice(), 2)).toBeNull()
    expect(await pdfPageCount(pdf.slice())).toBe(1)
  })

  it("súbor, ktorý nie je PDF, vyhodí výnimku — volajúci ju zapíše", async () => {
    await expect(renderPdfPage(new Uint8Array([1, 2, 3]), 1)).rejects.toThrow()
  })
})
