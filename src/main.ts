import { initDiskScan } from './components/disk-scan/disk-scan.ts';
import { initHaze } from './components/haze/haze.ts';
import { initScrollAim } from './components/reticle/scroll-aim.ts';
import { initFabricScan } from './sections/hero/fabric-scan.ts';
import { initSiteFooter } from './sections/site-footer/site-footer.ts';
import { initSiteHeader } from './sections/site-header/site-header.ts';
import { initTechnologies } from './sections/technologies/technologies.ts';

initSiteHeader();
initHaze();
initScrollAim();
initFabricScan();
initTechnologies();
initDiskScan();
initSiteFooter();
