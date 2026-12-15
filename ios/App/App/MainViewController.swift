import UIKit
import Capacitor

// Hoofdscherm van de app: de gewone Capacitor-weergave, plus de eigen plugins van deze app.
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(ICloudBackupPlugin())
        bridge?.registerPluginInstance(SchermAanPlugin())
    }
}

// Houdt het scherm aan zolang het telscherm open is (aangeroepen vanuit schermAan() in js/opslag.js).
@objc(SchermAanPlugin)
public class SchermAanPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "SchermAanPlugin"
    public let jsName = "SchermAan"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "zet", returnType: CAPPluginReturnPromise)
    ]

    @objc func zet(_ call: CAPPluginCall) {
        let aan = call.getBool("aan") ?? false
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = aan
            call.resolve(["aan": UIApplication.shared.isIdleTimerDisabled])
        }
    }
}
