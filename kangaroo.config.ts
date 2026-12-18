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
          '1726e5a1c5061779cfc11a1cb2b3348456b72b94af38fd357ffb07c275ec0496',
        'aarch64-unknown-linux-gnu':
          'a2d0a171752508b3598a8a7511d36a6f69826e688192c8412a201374ddc0dca4',
        'x86_64-pc-windows-msvc.exe':
          '4ddee82906c70847d1c2682c6f96b8b8d353bd51060ce7531078cd7d7e8f1d00',
        'x86_64-apple-darwin': '5119e56a8e57aef932d0287b6a0cc11141fc254425f91da49265151559c0e555',
        'aarch64-apple-darwin': '876522fb26869a08c0e3a9b8c94286c11ddabdef7732bb4815e42d2549e44159',
      },
    },
  },
});
