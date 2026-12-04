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
    holochainVersion: '0.7.2',
    holochain: {
      sha256: {
        'x86_64-unknown-linux-gnu':
          '7db9c857fe06beae6eb81491bfbbd2f09aa1c8d540f86b8fe78d2bfc29acc3c2',
        'aarch64-unknown-linux-gnu':
          '99faf5ef94a92688ec376ef943dff065fdbe16194dc5784bfe3cbc38e081d5fe',
        'x86_64-pc-windows-msvc.exe':
          '42f93e6af4edca7b92a15d8c89371a6b46558d2a6f7c8d2e6b313f78aeea9d2f',
        'x86_64-apple-darwin': '5bec41bd14d7cbc52743db06375264aa935c5cc53d4ee7b2ea6016d7dd12bb74',
        'aarch64-apple-darwin': 'aa9399112826bf734875572b990d2f66e74eafe4118a0290936c753ed5a8be79',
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
