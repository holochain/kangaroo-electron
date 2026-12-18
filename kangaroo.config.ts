import { defineConfig } from './src/main/defineConfig';

export default defineConfig({
  appId: 'org.holochain.kangaroo-electron',
  productName: 'Holochain Kangaroo Electron',
  version: '0.1.0',
  macOSCodeSigning: false,
  windowsEVCodeSigning: false,
  fallbackToIndexHtml: true,
  autoUpdates: true,
  systray: true,
  passwordMode: 'password-optional',
  bootstrapUrl: 'https://dev-test-bootstrap2.holochain.org/',
  relayUrl: 'https://dev-test-bootstrap2.holochain.org/',
  bins: {
    holochainVersion: '0.7.3-rc.0',
    holochain: {
      sha256: {
        'x86_64-unknown-linux-gnu':
          '1728b442400ff7b1e0276817d8990cc019b7ddb3e1eff50261835aa79b2f712b',
        'aarch64-unknown-linux-gnu':
          '93d5402931054f326acf5295cf81b30ebd157214aadd9e348aeb784ca92650a1',
        'x86_64-pc-windows-msvc.exe':
          '6ace272c4c5ed6a9700ea43e319067aea947859c59be5755a691e50ead83607f',
        'x86_64-apple-darwin': '23257ae79a512c25a1bd246f579cb3f12f606e5c540e1d4ca7a1bc37c2d39d3a',
        'aarch64-apple-darwin': '4450ee7b5748f9b23d58a69bbab95a2a0746a8ce0b666dfd9938b1f160aeffe8',
      },
    },
    lair: {
      sha256: {
        'x86_64-unknown-linux-gnu':
          '15f14b9300484e73f96895de4b2a6afcd370188f29ea9ed6e1644fb934dc5ed4',
        'aarch64-unknown-linux-gnu':
          '8a9d95cf4d6bc8366ce19cc04c000183560150249fb06373cd4a8ed8444ce51f',
        'x86_64-pc-windows-msvc.exe':
          '1eafbbd2bc4b7d836d45308a8604de8c8e82bbf35dbd9496c72512a5c645dc57',
        'x86_64-apple-darwin': 'bb929e8395aaaaf503c9643908b25f3aa02180a4c5d99ecc84c712e54ec6e223',
        'aarch64-apple-darwin': 'dd3063f280a8cf8cbfa18798cff61d7605cd2ff7cbc1f49a707e5f29ddbc0dd3',
      },
    },
  },
});
