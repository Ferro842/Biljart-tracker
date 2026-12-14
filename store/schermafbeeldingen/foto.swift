// Maakt een schermafbeelding van een webpagina op exacte pixelmaat (zonder extra pakketten: WKWebView).
// Gebruik: swift foto.swift <lijst.txt>   met per regel:  <url>\t<breedte px>\t<hoogte px>\t<uitvoer.png>
// De pagina zet document.title op "klaar" als hij gefotografeerd mag worden (of "fout: ...").
import AppKit
import WebKit

let regels = try! String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8).split(separator: "\n").map { $0.split(separator: "\t").map(String.init) }

final class Maker: NSObject {
  var i = 0
  var web: WKWebView!
  var venster: NSWindow!
  var pogingen = 0
  func volgende() {
    if i >= regels.count { exit(0) }
    let r = regels[i]
    let b = CGFloat(Double(r[1])!), h = CGFloat(Double(r[2])!)
    let conf = WKWebViewConfiguration()
    conf.websiteDataStore = .nonPersistent()
    web = WKWebView(frame: NSRect(x: 0, y: 0, width: b, height: h), configuration: conf)
    venster = NSWindow(contentRect: NSRect(x: -20000, y: -20000, width: b, height: h), styleMask: [.borderless], backing: .buffered, defer: false)
    venster.contentView = web
    venster.orderBack(nil)
    pogingen = 0
    web.load(URLRequest(url: URL(string: r[0])!))
    wacht()
  }
  func wacht() {
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
      self.pogingen += 1
      let titel = self.web.title ?? ""
      if titel == "klaar" { self.foto() }
      else if titel.hasPrefix("fout") || self.pogingen > 100 { print("MISLUKT \(regels[self.i][3]): \(titel)"); self.i += 1; self.volgende() }
      else { self.wacht() }
    }
  }
  func foto() {
    let r = regels[i]
    let b = Int(r[1])!, h = Int(r[2])!
    let c = WKSnapshotConfiguration()
    c.afterScreenUpdates = true
    web.takeSnapshot(with: c) { beeld, fout in
      guard let beeld = beeld else { print("MISLUKT \(r[3]): \(String(describing: fout))"); self.i += 1; self.volgende(); return }
      let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: b, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
      rep.size = NSSize(width: b, height: h)
      NSGraphicsContext.saveGraphicsState()
      let ctx = NSGraphicsContext(bitmapImageRep: rep)!
      ctx.imageInterpolation = .high
      NSGraphicsContext.current = ctx
      beeld.draw(in: NSRect(x: 0, y: 0, width: b, height: h), from: .zero, operation: .copy, fraction: 1)
      NSGraphicsContext.restoreGraphicsState()
      try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: r[3]))
      print("ok \(r[3])")
      self.i += 1
      self.volgende()
    }
  }
}
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let maker = Maker()
maker.volgende()
app.run()
