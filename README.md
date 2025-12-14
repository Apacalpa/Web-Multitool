# Web Multi-tool

A powerful, free and open-source browser extension that supercharges your workflow. Highlight any text, right-click, and instantly search across dozens of services - no more copy-pasting between tabs. Compatible with all Chromium-based browsers (Chrome, Edge, Brave, Opera) and Firefox.

Built for everyone - whether you're investigating something, researching other things, checking stuff out, or just need quick access to your favorite search engines.

## What's New in v0.0.3

- **Modern Space-Themed UI**: Complete redesign with an intuitive tabbed interface
- **Enhanced Security**: Dangerous protocol detection, CSP implementation, local resource bundling
- **Smart Validation**: Real-time JSON validation with detailed error messages
- **Better Developer Experience**: Modular code structure, comprehensive error handling
- **Cross-Browser Support**: Fully compatible with Chrome, Edge, Firefox, and other Chromium browsers
- **Roadmap & Feature Planning**: See what's coming next in the Development tab
- **Fixed Base64 Unicode Bug**: Now properly handles international characters

## Key Features

**Security & Investigation:**
- IP Reputation Lookup using VirusTotal & AbuseIPDB
- IP Info Lookup using Tor relay checker & WHOIS
- Hash Reputation Lookup using VirusTotal
- Domain Reputation Lookup using VirusTotal & AbuseIPDB
- Domain Info Lookup using Alienvault
- Living off the land binaries (LOLBas) Lookup
- Event ID Lookup (Windows, Sharepoint, SQL Server, Exchange, Sysmon)
- CVE Info using cve.mitre.org
- Blockchain Address Lookup using blockchain.com

**Development & Utilities:**
- Base64 & HEX Decoding using CyberChef
- File Extension & Filename Lookup
- MAC Address Manufacturer Lookup
- UserAgent Parsing
- Microsoft Error Code Lookup

**Customization:**
- Visual JSON editor with syntax highlighting
- Hierarchical menu structures with folders
- Import/Export configurations
- Text encoding support (URL encode, Base64)
- Find & replace patterns
- Cloud sync across devices

## Installation

### Option 1: Install from Browser Stores

**Chrome Web Store:**  
[Install Web Multi-tool for Chrome](https://chrome.google.com/webstore) *(Coming Soon)*

**Firefox Add-ons:**  
[Install Web Multi-tool for Firefox](https://addons.mozilla.org) *(Coming Soon)*

### Option 2: Manual Installation (Developer Mode):

1. **Download** or clone this repository
2. **Open your browser's extension page:**
   - Chrome/Edge: `chrome://extensions/` or `edge://extensions/`
   - Firefox: `about:debugging#/runtime/this-firefox`
3. **Enable Developer Mode** (Chrome/Edge) or click **Load Temporary Add-on** (Firefox)
4. Click **Load Unpacked** and select the `src` folder
5. Done! The extension is ready to use

## Customization

Right-click the extension icon and select **Options** to access the modern configuration interface:

- **Editor Tab**: Edit your context menu structure with a beautiful CodeMirror editor
- **Documentation Tab**: Complete guide on creating custom menus, encodings, and nested structures  
- **Development Tab**: View the roadmap, upcoming features, and other projects

The extension validates your JSON in real-time and shows helpful error messages if something's wrong.

## Roadmap

We're building features that make Web Multi-tool accessible and powerful for everyone:

**Coming Soon:**
- Visual menu builder with drag-and-drop
- Template library with pre-built menu packs
- Smart suggestions based on usage
- Bulk operations for multiple lookups
- Advanced text transformation tools

Check the **Development** tab in the options page for the full roadmap!

## Acknowledgments

This project was inspired by and built upon the foundation of [SOC Multi-tool](https://github.com/zdhenard42/SOC-Multitool) by zdhenard42. While Web Multi-tool has been significantly restructured and enhanced with new features, modern UI, and improved architecture, we're grateful for the original concept and initial implementation that made this possible.

## Contributing

Web Multi-tool is community-driven! Contributions are welcome:

- Report bugs via [GitHub Issues](https://github.com/Apacalpa/Web-Multitool/issues)
- Suggest features or improvements
- Submit pull requests
- Help improve documentation
- Star the repo if you find it useful!

## Support the Project

If Web Multi-tool saves you time and makes your workflow easier, consider buying me a coffee! Your support helps keep this project maintained and fuels the development of new features.

**Support via:**
- **Ko-fi**: [ko-fi.com/apacalpa](https://ko-fi.com/apacalpa)
- **PayPal**: [paypal.me/apacalpa](https://paypal.me/apacalpa)
- **GitHub Sponsors**: [github.com/sponsors/Apacalpa](https://github.com/sponsors/Apacalpa)
- **Crypto (BTC)**: `your-btc-address-here`
- **Crypto (ETH)**: `your-eth-address-here`

Every contribution is appreciated and goes directly toward improving the extension and other tools!

## License

This project is available under the Web Multi-tool Non-Commercial License v1.0. See `LICENSE` for details.

## Links

- **Website**: [apacalpa.com](https://apacalpa.com)
- **GitHub**: [Apacalpa/Web-Multitool](https://github.com/Apacalpa/Web-Multitool)
- **Chrome Web Store**: [Install for Chrome](https://chrome.google.com/webstore) *(Coming Soon)*
- **Firefox Add-ons**: [Install for Firefox](https://addons.mozilla.org) *(Coming Soon)*
- **Issues**: [Report a bug or request a feature](https://github.com/Apacalpa/Web-Multitool/issues)

---

*Crafted with love and way too much caffeine by [Apacalpa](https://apacalpa.com)*
