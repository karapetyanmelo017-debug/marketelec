import { useState, useMemo } from "react";
import "./App.css";

const CATEGORIES = ["All","Smartphones","Laptops","Tablets","Headphones","Smartwatches","Cameras","Accessories","Gaming","Audio","TVs"];

const PRODUCTS = [
  {id:1,cat:"Smartphones",name:"iPhone 15 Pro Max",price:1299,img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",desc:"Apple's titanium flagship with A17 Pro chip and 48MP main camera system.",pros:["Titanium build","A17 Pro chip","48MP ProRAW camera","USB-C 3.0","Action Button"],specs:{Display:"6.7\" Super Retina XDR OLED",Chip:"A17 Pro",RAM:"8 GB",Storage:"256 GB – 1 TB",Battery:"4422 mAh",OS:"iOS 17"}},
  {id:2,cat:"Smartphones",name:"Samsung Galaxy S24 Ultra",price:1199,img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80",desc:"Ultimate Android powerhouse with S Pen and 200MP camera.",pros:["200MP camera","S Pen included","AI features","Titanium frame","7 yr updates"],specs:{Display:"6.8\" QHD+ Dynamic AMOLED",Chip:"Snapdragon 8 Gen 3",RAM:"12 GB",Storage:"256 GB – 1 TB",Battery:"5000 mAh",OS:"Android 14"}},
  {id:3,cat:"Smartphones",name:"Google Pixel 9 Pro",price:999,img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",desc:"Pure Android with best-in-class computational photography.",pros:["Best night photography","7 yr OS updates","Google AI on-device","Call Screen"],specs:{Display:"6.3\" LTPO OLED",Chip:"Google Tensor G4",RAM:"16 GB",Storage:"128 – 1024 GB",Battery:"4700 mAh",OS:"Android 14"}},
  {id:4,cat:"Smartphones",name:"OnePlus 12",price:799,img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",desc:"Flagship killer with Hasselblad tuning and 100W SUPERVOOC charging.",pros:["100W wired charging","Hasselblad calibration","120Hz LTPO","Alert Slider"],specs:{Display:"6.82\" LTPO3 AMOLED",Chip:"Snapdragon 8 Gen 3",RAM:"12 GB",Storage:"256 / 512 GB",Battery:"5400 mAh",OS:"OxygenOS 14"}},
  {id:5,cat:"Smartphones",name:"Xiaomi 14 Ultra",price:899,img:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&q=80",desc:"Photography masterpiece with Leica 1-inch sensor and variable aperture.",pros:["1-inch Leica sensor","Variable aperture","90W wireless","Ceramic back"],specs:{Display:"6.73\" LTPO AMOLED",Chip:"Snapdragon 8 Gen 3",RAM:"16 GB",Storage:"512 GB",Battery:"5000 mAh",OS:"HyperOS"}},
  {id:6,cat:"Smartphones",name:"iPhone 15",price:799,img:"https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&q=80",desc:"Dynamic Island comes to standard iPhone with USB-C and A16 Bionic.",pros:["Dynamic Island","USB-C","A16 Bionic","48MP main camera"],specs:{Display:"6.1\" Super Retina XDR",Chip:"A16 Bionic",RAM:"6 GB",Storage:"128 – 512 GB",Battery:"3877 mAh",OS:"iOS 17"}},
  {id:7,cat:"Smartphones",name:"Samsung Galaxy A55",price:449,img:"https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80",desc:"Mid-range with IP67 water resistance and 120Hz AMOLED display.",pros:["IP67","50MP OIS camera","120Hz AMOLED","Metal frame"],specs:{Display:"6.6\" FHD+ AMOLED",Chip:"Exynos 1480",RAM:"8 GB",Storage:"128 / 256 GB",Battery:"5000 mAh",OS:"Android 14"}},
  {id:8,cat:"Smartphones",name:"Motorola Edge 50 Pro",price:549,img:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80",desc:"Thin design with 125W TurboPower charger and curved pOLED.",pros:["125W fast charge","Curved pOLED","Vegan leather","IP68"],specs:{Display:"6.7\" pOLED FHD+",Chip:"Snapdragon 7 Gen 3",RAM:"12 GB",Storage:"256 GB",Battery:"4500 mAh",OS:"Android 14"}},
  {id:9,cat:"Smartphones",name:"Sony Xperia 1 VI",price:1099,img:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80",desc:"Designed for creators with 4K OLED and variable telephoto zoom.",pros:["4K OLED 120Hz","Variable 85-170mm","3.5mm jack","Alpha camera tech"],specs:{Display:"6.5\" 4K OLED",Chip:"Snapdragon 8 Gen 3",RAM:"12 GB",Storage:"256 GB",Battery:"5000 mAh",OS:"Android 14"}},
  {id:10,cat:"Smartphones",name:"Realme GT6",price:599,img:"https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&q=80",desc:"AI-powered performance with 6000 nit display and 120W charging.",pros:["6000 nit display","120W charging","Dimensity 9300+","AI EraseX"],specs:{Display:"6.78\" AMOLED",Chip:"Dimensity 9300+",RAM:"16 GB",Storage:"512 GB",Battery:"5500 mAh",OS:"realme UI 5.0"}},
  {id:11,cat:"Laptops",name:"MacBook Pro 16\" M3 Max",price:3499,img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",desc:"Most powerful MacBook with M3 Max chip and 22-hour battery.",pros:["M3 Max chip","Liquid Retina XDR","22-hour battery","MagSafe 3"],specs:{Display:"16.2\" Liquid Retina XDR",Chip:"Apple M3 Max",RAM:"36 GB",Storage:"1 TB SSD",Battery:"22 hrs",OS:"macOS Sonoma"}},
  {id:12,cat:"Laptops",name:"Dell XPS 15",price:1999,img:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",desc:"Premium Windows ultrabook with OLED display and Intel Core Ultra 9.",pros:["OLED touchscreen","Slim bezels","Thunderbolt 4","Premium build"],specs:{Display:"15.6\" OLED 3.5K",Chip:"Intel Core Ultra 9",RAM:"32 GB",Storage:"1 TB SSD",Battery:"86 Wh",OS:"Windows 11"}},
  {id:13,cat:"Laptops",name:"ASUS ROG Zephyrus G16",price:2499,img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80",desc:"Ultra-slim gaming powerhouse with RTX 4090 and 240Hz QHD+ OLED.",pros:["RTX 4090","240Hz QHD+ OLED","MUX Switch","Ergolift hinge"],specs:{Display:"16\" QHD+ 240Hz OLED",CPU:"Intel Core i9-14900H",GPU:"RTX 4090",RAM:"32 GB DDR5",Storage:"2 TB SSD",OS:"Windows 11"}},
  {id:14,cat:"Laptops",name:"Lenovo ThinkPad X1 Carbon",price:1799,img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",desc:"Legendary business ultrabook — ultra-light and mil-spec durable.",pros:["Under 1.12 kg","MIL-SPEC durable","Outstanding keyboard","Core Ultra"],specs:{Display:"14\" IPS 2.8K",CPU:"Intel Core Ultra 7",RAM:"32 GB LPDDR5",Storage:"1 TB SSD",Battery:"57 Wh",OS:"Windows 11 Pro"}},
  {id:15,cat:"Laptops",name:"HP Spectre x360 14",price:1699,img:"https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&q=80",desc:"2-in-1 convertible with OLED display and gem-cut premium design.",pros:["2-in-1 convertible","OLED touchscreen","Stylus included","Gem-cut design"],specs:{Display:"14\" OLED 2.8K",CPU:"Intel Core Ultra 7",RAM:"32 GB",Storage:"1 TB SSD",Battery:"72 Wh",OS:"Windows 11"}},
  {id:16,cat:"Laptops",name:"MacBook Air 15\" M3",price:1299,img:"https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&q=80",desc:"World's best-selling laptop with M3 chip and 18-hour battery.",pros:["Fanless silent","18-hour battery","M3 chip","Liquid Retina 15\""],specs:{Display:"15.3\" Liquid Retina",Chip:"Apple M3",RAM:"16 GB",Storage:"512 GB SSD",Battery:"18 hrs",OS:"macOS Sonoma"}},
  {id:17,cat:"Laptops",name:"Razer Blade 16",price:2999,img:"https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?w=400&q=80",desc:"CNC aluminum gaming laptop with dual-mode Mini LED display.",pros:["Dual-mode Mini LED","RTX 4090","Thunderbolt 5","RGB keyboard"],specs:{Display:"16\" Mini LED 4K / FHD 240Hz",CPU:"Intel Core i9-14900HX",GPU:"RTX 4090",RAM:"32 GB",Storage:"2 TB SSD",OS:"Windows 11"}},
  {id:18,cat:"Laptops",name:"Acer Swift 14 AI",price:1099,img:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80",desc:"AI-ready laptop with Snapdragon X Elite and 28+ hour battery.",pros:["Snapdragon X Elite","28+ hr battery","Thin & light","NPU for AI"],specs:{Display:"14.5\" 2K IPS",CPU:"Snapdragon X Elite",RAM:"32 GB",Storage:"1 TB SSD",Battery:"72 Wh / 28+ hrs",OS:"Windows 11"}},
  {id:19,cat:"Laptops",name:"Microsoft Surface Laptop 6",price:1599,img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80",desc:"Refined elegance with PixelSense display and Intel Core Ultra.",pros:["PixelSense touchscreen","Alcantara palm rest","Thin bezel","Great speakers"],specs:{Display:"13.8\" PixelSense",CPU:"Intel Core Ultra 5",RAM:"16 GB",Storage:"512 GB SSD",Battery:"54 Wh",OS:"Windows 11"}},
  {id:20,cat:"Laptops",name:"LG Gram 17",price:1499,img:"https://images.unsplash.com/photo-1619073946812-fc36a7975cc4?w=400&q=80",desc:"Impossibly light 17-inch laptop under 1.35 kg with MIL-SPEC 810H.",pros:["Under 1.35 kg","17\" display","MIL-SPEC certified","Long battery"],specs:{Display:"17\" WQXGA IPS",CPU:"Intel Core Ultra 7",RAM:"32 GB",Storage:"2 TB SSD",Battery:"80 Wh",OS:"Windows 11"}},
  {id:21,cat:"Tablets",name:"iPad Pro 13\" M4",price:1299,img:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",desc:"Thinnest Apple product with M4 chip and Ultra Retina XDR OLED.",pros:["Ultra Retina XDR OLED","M4 chip","5.1mm thin","Apple Pencil Pro"],specs:{Display:"13\" Ultra Retina XDR OLED",Chip:"Apple M4",RAM:"8 GB",Storage:"256 GB – 2 TB",OS:"iPadOS 17"}},
  {id:22,cat:"Tablets",name:"Samsung Galaxy Tab S9 Ultra",price:1199,img:"https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=400&q=80",desc:"14.6-inch AMOLED beast with S Pen and IP68.",pros:["14.6\" AMOLED","S Pen included","IP68"],specs:{Display:"14.6\" AMOLED 120Hz",Chip:"Snapdragon 8 Gen 2",RAM:"12 GB",Storage:"256 – 512 GB",OS:"Android 14"}},
  {id:23,cat:"Tablets",name:"iPad Air 11\" M2",price:599,img:"https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&q=80",desc:"Perfect power and portability with M2 chip and Liquid Retina.",pros:["M2 chip","Liquid Retina","Apple Pencil","USB-C"],specs:{Display:"11\" Liquid Retina",Chip:"Apple M2",RAM:"8 GB",Storage:"128 – 512 GB",OS:"iPadOS 17"}},
  {id:24,cat:"Tablets",name:"Microsoft Surface Pro 10",price:1099,img:"https://images.unsplash.com/photo-1542435503-ec7b0f4b96a0?w=400&q=80",desc:"Versatile 2-in-1 with Intel Core Ultra and PixelSense Flow.",pros:["Detachable keyboard","OLED option","Core Ultra","NPU"],specs:{Display:"13\" PixelSense 120Hz",CPU:"Intel Core Ultra 7",RAM:"16 GB",Storage:"256 GB – 1 TB",OS:"Windows 11"}},
  {id:25,cat:"Tablets",name:"Lenovo Tab P12 Pro",price:649,img:"https://images.unsplash.com/photo-1604314035446-43e5e91aaafe?w=400&q=80",desc:"12.6-inch AMOLED with JBL quad speakers and stylus.",pros:["12.6\" AMOLED","Precision Pen 3","JBL quad speakers"],specs:{Display:"12.6\" AMOLED 2560×1600",Chip:"Snapdragon 870",RAM:"8 GB",Storage:"256 GB",OS:"Android 13"}},
  {id:26,cat:"Headphones",name:"Sony WH-1000XM5",price:349,img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",desc:"Industry-leading noise cancellation with 30-hour battery.",pros:["Best-in-class ANC","30hr battery","Multi-point","Speak-to-Chat"],specs:{Driver:"30 mm",Battery:"30 hrs ANC",Bluetooth:"5.2",Charging:"USB-C",Weight:"250g"}},
  {id:27,cat:"Headphones",name:"Apple AirPods Max",price:549,img:"https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=400&q=80",desc:"Premium over-ear with Adaptive Transparency and Spatial Audio.",pros:["Personalized Spatial Audio","Adaptive Transparency","Premium aluminum","H2 chip"],specs:{Driver:"40 mm dynamic",Battery:"20 hrs ANC",Bluetooth:"5.0",Charging:"USB-C",Weight:"385g"}},
  {id:28,cat:"Headphones",name:"Bose QuietComfort 45",price:279,img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80",desc:"Legendary Bose comfort with excellent ANC and 24-hour battery.",pros:["Iconic comfort","24hr battery","Voice assistant","Foldable"],specs:{Driver:"40 mm",Battery:"24 hrs",Bluetooth:"5.1",Charging:"USB-C",Weight:"238g"}},
  {id:29,cat:"Headphones",name:"Sennheiser Momentum 4",price:299,img:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80",desc:"60-hour battery with audiophile-grade sound and adaptive ANC.",pros:["60hr battery","Audiophile sound","Adaptive ANC","App EQ"],specs:{Driver:"42 mm",Battery:"60 hrs",Bluetooth:"5.2",Charging:"USB-C",Weight:"293g"}},
  {id:30,cat:"Headphones",name:"Jabra Evolve2 85",price:449,img:"https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400&q=80",desc:"Professional headset with busylight indicator and 10-mic system.",pros:["Busylight indicator","37hr battery","10-mic system","Hybrid ANC"],specs:{Battery:"37 hrs",Bluetooth:"5.0",Microphones:"10",Charging:"USB-C",Weight:"335g"}},
  {id:31,cat:"Smartwatches",name:"Apple Watch Ultra 2",price:799,img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",desc:"Built for extreme adventurers with 60-hour battery and dual-freq GPS.",pros:["60hr battery","Titanium case","Dual-freq GPS","100m water resistance"],specs:{Display:"49mm LTPO OLED",Chip:"S9 SiP",GPS:"L1+L5",WaterResistance:"100m",OS:"watchOS 10"}},
  {id:32,cat:"Smartwatches",name:"Samsung Galaxy Watch 7",price:299,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",desc:"Advanced health with BioActive Sensor and AI Sleep Coaching.",pros:["Body Composition scan","BioActive sensor","AI Sleep","Exynos W1000"],specs:{Display:"44mm Super AMOLED",RAM:"2 GB",Battery:"425 mAh / 40hrs",OS:"Wear OS 5"}},
  {id:33,cat:"Smartwatches",name:"Garmin Fenix 8",price:999,img:"https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&q=80",desc:"Adventure multisport GPS watch with solar charging and 16-day battery.",pros:["Solar charging","Built-in flashlight","Multi-GNSS GPS","16-day battery"],specs:{Display:"1.4\" AMOLED",Battery:"16 days / 46 solar",GPS:"Multi-band GNSS",WaterResistance:"100m",Weight:"89g"}},
  {id:34,cat:"Smartwatches",name:"Google Pixel Watch 3",price:349,img:"https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&q=80",desc:"Most capable Google watch with ECG and Loss of Pulse detection.",pros:["Loss of Pulse detection","24hr ECG","Fitbit Premium 6mo","UWB"],specs:{Display:"45mm AMOLED LTPO",Chip:"Tensor G3",Battery:"24 hrs",OS:"Wear OS 4",WaterResistance:"5ATM"}},
  {id:35,cat:"Smartwatches",name:"Apple Watch Series 10",price:399,img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&q=80",desc:"Thinnest Apple Watch with wider display and sleep apnea detection.",pros:["Thinnest design","Sleep apnea detection","Fast charging","Wide LTPO display"],specs:{Display:"46mm LTPO OLED",Chip:"S10 SiP",Battery:"18 hrs",OS:"watchOS 11",WaterResistance:"50m"}},
  {id:36,cat:"Cameras",name:"Sony Alpha A7R V",price:3899,img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",desc:"61-megapixel full-frame mirrorless with AI autofocus and 8-stop IBIS.",pros:["61MP full-frame","AI subject recognition","8-stop IBIS","4K 60fps"],specs:{Sensor:"61MP BSI CMOS Full-Frame",AF:"AI Phase-Detect 693 pts",Video:"4K 60fps / 8K",ISO:"100–32000",Mount:"Sony E-Mount"}},
  {id:37,cat:"Cameras",name:"Canon EOS R6 Mark II",price:2499,img:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",desc:"Sports shooter with 40fps burst and exceptional low-light performance.",pros:["40fps burst","6K RAW video","In-body stabilization","Dual SD slots"],specs:{Sensor:"24.2MP CMOS",AF:"1053 pts Dual Pixel",Video:"6K RAW / 4K 60fps",ISO:"100–102400",Mount:"Canon RF"}},
  {id:38,cat:"Cameras",name:"Fujifilm X-T5",price:1699,img:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",desc:"40MP APS-C retro camera with beloved film simulations.",pros:["40MP X-Trans sensor","Film simulations","Compact body","Weather-sealed"],specs:{Sensor:"40MP X-Trans V APS-C",Video:"6.2K 30fps",ISO:"125–12800",FilmSim:"20 modes",Mount:"Fujifilm X"}},
  {id:39,cat:"Cameras",name:"DJI Osmo Pocket 3",price:519,img:"https://images.unsplash.com/photo-1598327105854-c8674faddf79?w=400&q=80",desc:"Pocket cinema camera with 1-inch sensor and ActiveTrack 3.0.",pros:["1-inch sensor","ActiveTrack 3.0","4K 120fps","Foldable"],specs:{Sensor:"1-inch CMOS",Video:"4K 120fps",Stabilization:"3-axis gimbal",Battery:"166 min",Weight:"179g"}},
  {id:40,cat:"Cameras",name:"GoPro Hero 13 Black",price:399,img:"https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=400&q=80",desc:"Most versatile GoPro with HyperSmooth 6.0 and swappable lens mods.",pros:["HyperSmooth 6.0","Swappable lens mods","5.3K 60fps","Night effects"],specs:{Video:"5.3K 60fps",Photo:"27MP",WaterResistance:"10m",Battery:"154 min",Weight:"154g"}},
  {id:41,cat:"Gaming",name:"PlayStation 5 Pro",price:699,img:"https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&q=80",desc:"Enhanced PS5 with PSSR upscaling and 45% faster GPU.",pros:["45% faster GPU","PSSR upscaling","8K output","Wi-Fi 7"],specs:{CPU:"AMD Zen 2 Custom",GPU:"45% faster than PS5",RAM:"16 GB GDDR6",Storage:"2 TB SSD",Resolution:"Up to 8K"}},
  {id:42,cat:"Gaming",name:"Xbox Series X",price:499,img:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&q=80",desc:"Microsoft's most powerful console with true 4K and Game Pass.",pros:["True 4K 120fps","1TB NVMe SSD","Backward compatible","Game Pass ready"],specs:{CPU:"AMD Zen 2 8-core",GPU:"AMD RDNA 2 12 TF",RAM:"16 GB GDDR6",Storage:"1 TB NVMe",Resolution:"Up to 8K"}},
  {id:43,cat:"Gaming",name:"Nintendo Switch 2",price:449,img:"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&q=80",desc:"Next-gen Nintendo hybrid with 4K docked and 8-inch OLED screen.",pros:["4K docked gaming","HDR support","8-inch OLED","Backward compatible"],specs:{CPU:"NVIDIA custom",Display:"8\" OLED",RAM:"12 GB",Storage:"256 GB expandable",Battery:"5–9 hrs"}},
  {id:44,cat:"Gaming",name:"ASUS ROG Ally X",price:799,img:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80",desc:"Windows gaming handheld with Ryzen Z1 Extreme and 1080p 120Hz.",pros:["1080p 120Hz display","Ryzen Z1 Extreme","80Wh battery","XG Mobile eGPU"],specs:{CPU:"AMD Ryzen Z1 Extreme",Display:"7\" FHD 120Hz",RAM:"24 GB LPDDR5",Storage:"1 TB PCIe 4.0",OS:"Windows 11"}},
  {id:45,cat:"Gaming",name:"Razer DeathAdder V3 HyperSpeed",price:99,img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",desc:"Wireless ergonomic gaming mouse with Focus Pro 30K sensor.",pros:["Focus Pro 30K sensor","Ergonomic shape","90hr battery","Ultra-lightweight"],specs:{Sensor:"Focus Pro 30K Optical",DPI:"100–30,000",Battery:"90 hrs",Weight:"82g"}},
  {id:46,cat:"Audio",name:"Sonos Era 300",price:449,img:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80",desc:"Spatial audio speaker with Dolby Atmos and six drivers.",pros:["Dolby Atmos","6 drivers / 4 amps","AirPlay 2","Trueplay"],specs:{Drivers:"6",Amplifiers:"4",Connectivity:"AirPlay 2, BT",Weight:"4.47 kg"}},
  {id:47,cat:"Audio",name:"Marshall Stanmore III",price:379,img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",desc:"Iconic Marshall design with custom-tuned drivers and multi-host BT.",pros:["Marshall iconic design","Multi-host BT","Analog control knobs","Big room sound"],specs:{Power:"80W",Drivers:"1×tweeter + 2×woofer",Bluetooth:"5.0 aptX"}},
  {id:48,cat:"Audio",name:"Devialet Phantom I",price:1699,img:"https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&q=80",desc:"Audiophile wireless speaker with patented ADH technology and 108dB.",pros:["108 dB SPL","Patented ADH tech","No distortion","Aluminum shell"],specs:{Connectivity:"Wi-Fi / AirPlay 2",Dimensions:"255×170×170 mm",Weight:"11.5 kg"}},
  {id:49,cat:"Audio",name:"Apple AirPods Pro 2",price:249,img:"https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&q=80",desc:"H2 chip powers Adaptive Audio and Personalized Spatial Audio.",pros:["Adaptive Audio","Hearing Health features","USB-C case","6hr ANC battery"],specs:{Chip:"H2",Battery:"6 hrs / 30 hrs case",ANC:"Adaptive",Bluetooth:"5.3",WaterResistance:"IPX4"}},
  {id:50,cat:"Audio",name:"Samsung Galaxy Buds3 Pro",price:229,img:"https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=400&q=80",desc:"Premium earbuds with Blade Lights and AI-powered noise cancellation.",pros:["Blade Light LED","360° audio","AI adaptive ANC","Galaxy AI"],specs:{Battery:"6 hrs / 30 hrs case",Bluetooth:"5.4",WaterResistance:"IPX7",Latency:"<2ms gaming"}},
  {id:51,cat:"TVs",name:"Samsung QN900D 85\" Neo QLED 8K",price:4999,img:"https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=400&q=80",desc:"Flagship 8K Neo QLED with NQ8 AI Gen3 and Real Depth Enhancer.",pros:["8K 120fps","NQ8 AI Gen3","Real Depth Enhancer","Infinity One Design"],specs:{Resolution:"8K 7680×4320",Panel:"Neo QLED mini-LED",HDR:"HDR10+ / HLG",Refresh:"120Hz",SmartOS:"Tizen"}},
  {id:52,cat:"TVs",name:"LG G4 OLED 77\"",price:2999,img:"https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&q=80",desc:"Gallery OLED with MLA technology — 70% brighter than standard OLED.",pros:["MLA 70% brighter","α11 AI processor","webOS 24","G-Sync compatible"],specs:{Resolution:"4K 3840×2160",Panel:"OLED evo + MLA",HDR:"Dolby Vision / HDR10",Refresh:"144Hz",SmartOS:"webOS 24"}},
  {id:53,cat:"TVs",name:"Sony A95L QD-OLED 65\"",price:2499,img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",desc:"QD-OLED combines quantum dot color with perfect OLED blacks.",pros:["QD-OLED perfect blacks","XR Cognitive processor","Acoustic Surface+","4× HDMI 2.1"],specs:{Resolution:"4K",Panel:"QD-OLED",HDR:"Dolby Vision / HDR10",Refresh:"120Hz",SmartOS:"Google TV"}},
  {id:54,cat:"Accessories",name:"Apple MagSafe Charger 25W",price:39,img:"https://images.unsplash.com/photo-1601982425564-f80d66a6ec16?w=400&q=80",desc:"Faster MagSafe at 25W for iPhone 16 Pro. Perfectly aligned every time.",pros:["25W fast charging","Magnetic alignment","Braided cable","USB-C"],specs:{Power:"25W max",Compatibility:"iPhone 12+",Cable:"1m braided",Standard:"Qi2"}},
  {id:55,cat:"Accessories",name:"Samsung 45W USB-C Adapter",price:49,img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",desc:"Super fast 45W adapter for Galaxy and any USB-C device.",pros:["45W super fast","Universal USB-C","Compact","PD 3.0 compatible"],specs:{Power:"45W",Standard:"PD 3.0 / PPS",Connector:"USB-C"}},
  {id:56,cat:"Accessories",name:"Anker 737 Power Bank",price:149,img:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80",desc:"24,000mAh with 140W two-way charging — charge MacBook and phone.",pros:["140W output","24000mAh","Charges MacBook","Display screen"],specs:{Capacity:"24000 mAh",Output:"140W USB-C",Ports:"2× USB-C + 1× USB-A",Weight:"652g"}},
  {id:57,cat:"Accessories",name:"Logitech MX Master 3S",price:99,img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",desc:"Precision mouse with 8000 DPI and ultra-quiet clicks.",pros:["Ultra-quiet clicks","MagSpeed scroll","Multi-device pairing","USB-C charging"],specs:{Sensor:"8000 DPI Darkfield",Battery:"70 days",Buttons:"7 programmable",Weight:"141g"}},
  {id:58,cat:"Accessories",name:"Apple AirTag 4-Pack",price:99,img:"https://images.unsplash.com/photo-1589843038346-70a16e9d8e5b?w=400&q=80",desc:"Precision Finding with Ultra Wideband and global Find My network.",pros:["Precision Finding UWB","Find My network","1-year battery","IP67"],specs:{Connectivity:"Bluetooth 5.0 + UWB",Battery:"CR2032 ~1 year",WaterResistance:"IP67",Weight:"11g"}},
  {id:59,cat:"Accessories",name:"Samsung T9 Portable SSD 4TB",price:349,img:"https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80",desc:"Blazing 2,000 MB/s in a rugged IP65 drop-proof design.",pros:["2000 MB/s read","IP65","Drop resistant 3m","USB 3.2 Gen 2×2"],specs:{Capacity:"4 TB",ReadSpeed:"2000 MB/s",WriteSpeed:"1950 MB/s",WaterResistance:"IP65",Weight:"98g"}},
  {id:60,cat:"Accessories",name:"Belkin BoostCharge Pro 3-in-1",price:149,img:"https://images.unsplash.com/photo-1601982425564-f80d66a6ec16?w=400&q=80",desc:"Charge iPhone, AirPods and Apple Watch simultaneously.",pros:["MagSafe 15W","Watch + AirPods charging","Foldable stand","Premium build"],specs:{iPhone:"15W MagSafe",AppleWatch:"5W",AirPods:"5W Qi",Design:"Foldable"}},
  {id:61,cat:"Smartphones",name:"iPhone 14",price:599,img:"https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?w=400&q=80",desc:"Reliable previous-gen iPhone with Emergency SOS via satellite.",pros:["Emergency SOS satellite","Crash detection","48MP camera","A15 Bionic"],specs:{Display:"6.1\" Super Retina XDR",Chip:"A15 Bionic",RAM:"6 GB",Storage:"128–512 GB",Battery:"3279 mAh",OS:"iOS 17"}},
  {id:62,cat:"Smartphones",name:"Nothing Phone 2a",price:349,img:"https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&q=80",desc:"Affordable with iconic Glyph Interface and transparent back.",pros:["Glyph Interface","Transparent back","50MP OIS","5000mAh"],specs:{Display:"6.7\" AMOLED 120Hz",Chip:"Dimensity 7200 Pro",RAM:"8/12 GB",Storage:"128/256 GB",Battery:"5000 mAh"}},
  {id:63,cat:"Laptops",name:"Lenovo Legion 9i",price:3499,img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80",desc:"Extreme gaming laptop with liquid metal cooling and RTX 4090.",pros:["Liquid metal cooler","Mini LED display","RTX 4090","Thunderbolt 4"],specs:{CPU:"Intel Core i9-14900HX",GPU:"RTX 4090",Display:"16\" Mini LED QHD 240Hz",RAM:"32 GB DDR5",Storage:"2 TB SSD"}},
  {id:64,cat:"Headphones",name:"Audio-Technica ATH-M50xBT2",price:179,img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",desc:"Studio-standard monitoring headphones now with Bluetooth 5.0.",pros:["Studio sound","50hr battery","Low-latency gaming mode","Foldable"],specs:{Driver:"45mm",Battery:"50 hrs",Bluetooth:"5.0",Weight:"307g"}},
  {id:65,cat:"Smartwatches",name:"Amazfit GTR 4",price:199,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",desc:"Premium smartwatch with 150+ sports modes and 26-day battery.",pros:["26 day battery","150+ sports modes","Built-in GPS","AMOLED display"],specs:{Display:"1.43\" AMOLED",Battery:"26 days",GPS:"L1 + L5 dual-band",WaterResistance:"5ATM"}},
  {id:66,cat:"Cameras",name:"Insta360 X4",price:499,img:"https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=400&q=80",desc:"8K 360° camera with AI editing and invisible selfie stick effect.",pros:["8K 360° video","Invisible selfie stick","AI editing","72 min battery"],specs:{Video:"8K 360° / 5.7K 60fps",Photo:"72MP",WaterResistance:"10m",Weight:"203g"}},
  {id:67,cat:"Gaming",name:"SteelSeries Arctis Nova Pro",price:349,img:"https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?w=400&q=80",desc:"Hi-Fi gaming headset with ClearCast Gen 2 mic and active ANC.",pros:["Hi-Fi sound","ClearCast Gen 2 mic","Active ANC","Swappable batteries"],specs:{Driver:"40mm Nova Pro",ANC:"Active",Platform:"PC/PS/Switch"}},
  {id:68,cat:"Audio",name:"JBL Charge 6",price:199,img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",desc:"24-hour playtime portable speaker with built-in power bank.",pros:["24hr playtime","Power bank","IP67","PartyBoost"],specs:{Power:"30W",Battery:"24 hrs",WaterResistance:"IP67",Weight:"965g"}},
  {id:69,cat:"TVs",name:"Hisense U9N 75\" Mini LED",price:1999,img:"https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&q=80",desc:"5000 nit Mini LED with Dolby Vision IQ for stunning HDR.",pros:["5000 nit","Mini LED","Dolby Vision IQ","HDMI 2.1"],specs:{Resolution:"4K",Panel:"Mini LED ULED X",HDR:"Dolby Vision IQ",Refresh:"144Hz",SmartOS:"VIDAA U7"}},
  {id:70,cat:"Accessories",name:"Twelve South MagSafe Stand",price:79,img:"https://images.unsplash.com/photo-1589843038346-70a16e9d8e5b?w=400&q=80",desc:"Aluminum MagSafe stand for desk charging portrait or landscape.",pros:["Premium aluminum","Portrait + landscape","MagSafe 15W","Cable management"],specs:{Compatibility:"iPhone 12+",Charging:"MagSafe 15W",Material:"Aluminum"}},
  {id:71,cat:"Smartphones",name:"Huawei Pura 70 Pro",price:999,img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",desc:"Variable aperture camera with satellite communication.",pros:["Variable aperture","Satellite calling","50MP periscope","Kirin 9010"],specs:{Display:"6.8\" LTPO OLED",Chip:"Kirin 9010",RAM:"12 GB",Storage:"512 GB",Battery:"5000 mAh"}},
  {id:72,cat:"Laptops",name:"Framework Laptop 16",price:1399,img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",desc:"World's first modular 16-inch laptop with swappable GPU bay.",pros:["Modular GPU bay","Fully repairable","16\" 165Hz display","Ryzen 7940HX"],specs:{CPU:"AMD Ryzen 7940HX",Display:"16\" QHD 165Hz",RAM:"Up to 64 GB",Storage:"Up to 8 TB"}},
  {id:73,cat:"Tablets",name:"Amazon Fire Max 11",price:229,img:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",desc:"Amazon's sharpest tablet with 14-hour battery.",pros:["14hr battery","USB-C 3.2","Keyboard folio","Vivid display"],specs:{Display:"11\" 2000×1200 IPS",RAM:"4 GB",Storage:"64/128 GB",Battery:"14 hrs",OS:"Fire OS 8"}},
  {id:74,cat:"Headphones",name:"Soundcore Space Q45",price:79,img:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80",desc:"Best-value ANC headphones with 50-hour battery and Hi-Res audio.",pros:["50hr battery","Hi-Res certified","Hybrid ANC","Foldable"],specs:{Battery:"50 hrs ANC",ANC:"Hybrid",Bluetooth:"5.3",Weight:"257g"}},
  {id:75,cat:"Smartwatches",name:"Fitbit Charge 6",price:159,img:"https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&q=80",desc:"Advanced fitness tracker with ECG and built-in GPS.",pros:["Built-in GPS","ECG app","Fitbit Premium 6mo","7 day battery"],specs:{Display:"AMOLED color",Battery:"7 days",GPS:"Built-in",SportsMode:"40+",WaterResistance:"50m"}},
  {id:76,cat:"Gaming",name:"Corsair K100 RGB",price:229,img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",desc:"Flagship mechanical keyboard with OPX optical switches.",pros:["OPX optical switches","Per-key RGB","Macro wheel","USB passthrough"],specs:{Switches:"Corsair OPX Optical",RGB:"Per-key RGB",Polling:"4000Hz",Weight:"1.32 kg"}},
  {id:77,cat:"Cameras",name:"Nikon Z6III",price:2499,img:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",desc:"Partially stacked sensor with 6K 60fps ProRes RAW internal.",pros:["6K ProRes RAW internal","Partially stacked sensor","20fps burst","Dual slots"],specs:{Sensor:"24.5MP Partially Stacked CMOS",Video:"6K 60fps ProRes RAW",ISO:"100–64000",Mount:"Nikon Z"}},
  {id:78,cat:"Audio",name:"Harman Kardon Onyx Studio 8",price:299,img:"https://images.unsplash.com/photo-1619073946812-fc36a7975cc4?w=400&q=80",desc:"Globe-shaped portable speaker with 360-degree sound.",pros:["360° sound","8hr battery","Premium design","Multi-host BT"],specs:{Power:"50W",Battery:"8 hrs",Bluetooth:"5.3",WaterResistance:"IPX7",Weight:"2.1 kg"}},
  {id:79,cat:"Accessories",name:"Logitech Combo Touch iPad Pro",price:199,img:"https://images.unsplash.com/photo-1542435503-ec7b0f4b96a0?w=400&q=80",desc:"Detachable keyboard case with trackpad and backlit keys.",pros:["Backlit keyboard","Trackpad included","All-angle kickstand","USB-C passthrough"],specs:{Compatibility:"iPad Pro 11\"",Backlight:"Yes",Trackpad:"Multi-touch",Connection:"Smart Connector"}},
  {id:80,cat:"TVs",name:"TCL QM8 85\" QLED",price:1799,img:"https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=400&q=80",desc:"Massive 85-inch QLED with Mini LED and Google TV.",pros:["Mini LED local dimming","144Hz gaming","Google TV","Dolby Vision IQ"],specs:{Resolution:"4K",Panel:"QLED Mini LED",HDR:"Dolby Vision IQ",Refresh:"144Hz",SmartOS:"Google TV"}},
  {id:81,cat:"Smartphones",name:"Vivo X100 Ultra",price:949,img:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&q=80",desc:"200MP periscope telephoto with Zeiss optics and 100W charging.",pros:["200MP periscope","Zeiss optics","100W charging","6000mAh"],specs:{Display:"6.78\" AMOLED 120Hz",Chip:"Snapdragon 8 Gen 3",RAM:"16 GB",Storage:"512 GB",Battery:"6000 mAh"}},
  {id:82,cat:"Laptops",name:"MSI Titan 18 HX",price:3999,img:"https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?w=400&q=80",desc:"Desktop-class power with Core Ultra 9 and RTX 4090 in 4K Mini LED.",pros:["4K Mini LED 120Hz","RTX 4090","Core Ultra 9","Mechanical keyboard"],specs:{CPU:"Intel Core Ultra 9",GPU:"RTX 4090 250W",Display:"18\" 4K Mini LED 120Hz",RAM:"128 GB DDR5",Storage:"4 TB SSD"}},
  {id:83,cat:"Accessories",name:"Peak Design Mobile Case iPhone 15 Pro",price:59,img:"https://images.unsplash.com/photo-1601982425564-f80d66a6ec16?w=400&q=80",desc:"Slim case with built-in MagSafe and ecosystem integration.",pros:["MagSafe built-in","Ultra-slim","Ecosystem integration","MIL-SPEC drop"],specs:{Compatibility:"iPhone 15 Pro",Material:"Recycled polycarbonate",Drop:"MIL-SPEC",Weight:"23g"}},
  {id:84,cat:"Gaming",name:"Sony DualSense Edge",price:199,img:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80",desc:"Professional PS5 controller with swappable modules and back buttons.",pros:["Swappable components","Back buttons","Trigger stops","Custom profiles"],specs:{Platform:"PlayStation 5",Battery:"4–12 hrs",Connection:"USB-C / BT 5.1",BackPaddles:"4"}},
  {id:85,cat:"Tablets",name:"Xiaomi Pad 6 Max 14",price:699,img:"https://images.unsplash.com/photo-1604314035446-43e5e91aaafe?w=400&q=80",desc:"14-inch tablet with Snapdragon 8 Gen 2 and 2.8K display.",pros:["14\" 2.8K display","Snapdragon 8 Gen 2","10090mAh","Keyboard cover"],specs:{Display:"14\" 2.8K 144Hz",Chip:"Snapdragon 8 Gen 2",RAM:"12 GB",Storage:"256/512 GB",Battery:"10090 mAh"}},
  {id:86,cat:"Headphones",name:"Bang & Olufsen Beoplay HX",price:499,img:"https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400&q=80",desc:"Danish luxury with 35-hour ANC and premium aluminum + leather.",pros:["Premium aluminum & leather","35hr ANC","Transparent hearing","Exceptional build"],specs:{Battery:"35 hrs ANC",ANC:"Hybrid",Bluetooth:"5.1",Weight:"253g"}},
  {id:87,cat:"Audio",name:"Sonos Roam 2",price:179,img:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80",desc:"Compact portable speaker with Automatic Trueplay and IP67.",pros:["IP67 waterproof","10hr battery","Auto-Trueplay","Bluetooth + Wi-Fi"],specs:{Battery:"10 hrs",WaterResistance:"IP67",Connectivity:"Wi-Fi 4 + BT 5.0",Weight:"430g"}},
  {id:88,cat:"Cameras",name:"Panasonic Lumix S5 II",price:1999,img:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",desc:"Hybrid photo-video with phase-detect AF and 6K open-gate.",pros:["Phase-detect AF","6K open-gate","Dual native ISO","L-Mount"],specs:{Sensor:"24.2MP Full-Frame CMOS",Video:"6K / 4K 60fps",IBIS:"5-axis 5 stops",Mount:"Leica L",Weight:"740g"}},
  {id:89,cat:"Smartwatches",name:"Withings ScanWatch 2",price:349,img:"https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&q=80",desc:"Medical-grade hybrid smartwatch with 30-day battery and ECG.",pros:["30 day battery","ECG + SpO2","Classic analog design","Sleep apnea detection"],specs:{Display:"Hybrid analog + digital",Battery:"30 days",Sensors:"ECG, SpO2, temp",WaterResistance:"5ATM",Weight:"40g"}},
  {id:90,cat:"TVs",name:"Philips OLED+ 908 65\"",price:2799,img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",desc:"MLA OLED with 4-sided Ambilight and Bowers & Wilkins Atmos.",pros:["4-sided Ambilight","B&W Atmos audio","MLA OLED","P5 AI Picture Engine"],specs:{Resolution:"4K",Panel:"WOLED + MLA",HDR:"Dolby Vision / HDR10+",Refresh:"120Hz",SmartOS:"Titan OS"}},
  {id:91,cat:"Gaming",name:"Logitech G Pro X Superlight 2",price:159,img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",desc:"Ultra-light 60g wireless gaming mouse with HERO 2 32K DPI.",pros:["60g ultra-light","32000 DPI HERO 2","95hr battery","8000Hz polling"],specs:{Sensor:"HERO 2 32000 DPI",Weight:"60g",Battery:"95 hrs",Connection:"LIGHTSPEED 2.4GHz"}},
  {id:92,cat:"Accessories",name:"Ugreen Nexode 300W GaN",price:199,img:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80",desc:"300W GaN desktop charger with 6 ports for your entire desk.",pros:["300W total output","6 ports","GaN III","Charges 6 devices"],specs:{TotalPower:"300W",Ports:"4× USB-C + 2× USB-A",Technology:"GaN III",MaxPort:"140W single"}},
  {id:93,cat:"Smartphones",name:"Asus ROG Phone 8 Pro",price:1099,img:"https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&q=80",desc:"Ultimate gaming phone with 165Hz display and AeroActive Cooler X.",pros:["165Hz AMOLED","AeroActive Cooler X","5500mAh","Game X Mode"],specs:{Display:"6.78\" AMOLED 165Hz",Chip:"Snapdragon 8 Gen 3",RAM:"24 GB",Storage:"1 TB",Battery:"5500 mAh"}},
  {id:94,cat:"Laptops",name:"Samsung Galaxy Book4 Ultra",price:2999,img:"https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&q=80",desc:"Premium Windows laptop with 3K AMOLED and RTX 4070 GPU.",pros:["3K AMOLED 120Hz","RTX 4070 GPU","Galaxy AI","Slim 16.5mm"],specs:{CPU:"Intel Core Ultra 9",GPU:"RTX 4070",Display:"16\" 3K AMOLED 120Hz",RAM:"32 GB",Storage:"1 TB SSD"}},
  {id:95,cat:"Headphones",name:"Bose QuietComfort Ultra Earbuds",price:299,img:"https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=400&q=80",desc:"Bose's best earbuds with Immersive Audio and world-class ANC.",pros:["Immersive spatial audio","Best-in-class ANC","6hr battery","CustomTune"],specs:{Battery:"6 hrs / 24 hrs case",ANC:"World-class",Bluetooth:"5.3",WaterResistance:"IPX4"}},
  {id:96,cat:"Tablets",name:"Lenovo Tab Extreme",price:899,img:"https://images.unsplash.com/photo-1604314035446-43e5e91aaafe?w=400&q=80",desc:"14.5-inch OLED with Dimensity 9000 and spectacular 3K display.",pros:["14.5\" 3K OLED","12000mAh","JBL Dolby Atmos","Stylus support"],specs:{Display:"14.5\" OLED 3K",Chip:"Dimensity 9000",RAM:"12 GB",Storage:"256 GB",Battery:"12000 mAh"}},
  {id:97,cat:"Gaming",name:"Backbone One Controller",price:99,img:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80",desc:"Transform your iPhone into a console with Xbox button layout.",pros:["Xbox button layout","Pass-through charging","No latency","Backbone app"],specs:{Platform:"iPhone / Android",Connection:"Lightning / USB-C",Charging:"Pass-through",Weight:"130g"}},
  {id:98,cat:"Audio",name:"KEF LSX II LT",price:999,img:"https://images.unsplash.com/photo-1619073946812-fc36a7975cc4?w=400&q=80",desc:"Award-winning Uni-Q driver bookshelf speakers with built-in streaming.",pros:["KEF Uni-Q driver","Built-in streaming","Wireless or wired","Room EQ"],specs:{Power:"100W total",Driver:"KEF Uni-Q coaxial",Connectivity:"Wi-Fi / BT / Optical",Weight:"3.7 kg each"}},
  {id:99,cat:"Cameras",name:"OM System OM-5",price:999,img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",desc:"Compact weather-sealed mirrorless with 7.5-stop IBIS.",pros:["IP53 weather sealed","7.5-stop IBIS","Compact & light","Handheld 50MP mode"],specs:{Sensor:"20.4MP Live MOS MFT",IBIS:"7.5 stops",Video:"4K 30fps",WaterResistance:"IP53",Mount:"MFT"}},
  {id:100,cat:"Accessories",name:"HyperX Cloud Alpha Wireless",price:199,img:"https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?w=400&q=80",desc:"300-hour wireless battery gaming headset with dual-chamber drivers.",pros:["300hr battery","Dual-chamber drivers","Detachable mic","Solid build"],specs:{Battery:"300 hrs",Connection:"2.4GHz wireless",Driver:"53mm dual-chamber",Weight:"335g"}},
  {id:101,cat:"Smartphones",name:"ZTE Axon 60 Ultra",price:699,img:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80",desc:"Under-display camera for a true full-screen experience.",pros:["Under-display camera","AI triple camera","6.9\" AMOLED","80W fast charge"],specs:{Display:"6.9\" AMOLED 144Hz",Chip:"Snapdragon 8s Gen 3",RAM:"12 GB",Storage:"256 GB",Battery:"5000 mAh"}},
  {id:102,cat:"Laptops",name:"Gigabyte AERO 16 OLED",price:2499,img:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80",desc:"Creator laptop with DCI-P3 100% OLED and NVIDIA Studio certification.",pros:["DCI-P3 100% OLED","NVIDIA Studio certified","4K 120Hz","Thunderbolt 4"],specs:{CPU:"Intel Core Ultra 9",GPU:"RTX 4070",Display:"16\" 4K OLED 120Hz",RAM:"32 GB",Storage:"2 TB SSD"}},
  {id:103,cat:"Gaming",name:"Turtle Beach Stealth Ultra",price:199,img:"https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&q=80",desc:"Multi-platform controller with built-in OLED display and back paddles.",pros:["Built-in OLED display","Back paddles","Multi-platform","30hr battery"],specs:{Platform:"Xbox / PC / Mobile",Battery:"30 hrs",Display:"0.96\" OLED",BackPaddles:"4"}},
  {id:104,cat:"Accessories",name:"DJI Mini 4 Pro Drone",price:759,img:"https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&q=80",desc:"Under 249g drone with omnidirectional sensing and 4K 100fps video.",pros:["Under 249g","Omnidirectional sensing","4K 100fps","34-min flight"],specs:{Weight:"<249g",Video:"4K/100fps HDR",FlightTime:"34 min",Range:"20 km",ObstacleSensing:"Omnidirectional"}},
];

const getInitials = (first, last) =>
  `${first.trim()[0] || ""}${last.trim()[0] || ""}`.toUpperCase();

function AuthModal({ onRegister }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [err, setErr] = useState("");

  const submit = () => {
    if (!first.trim() || !last.trim()) { setErr("Both fields are required"); return; }
    onRegister(first.trim(), last.trim());
  };

  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-logo">MC</div>
        <h2 className="modal-title">Welcome to Mobile Center</h2>
        <p className="modal-sub">Create your account to continue</p>
        <input className="input" placeholder="First Name" value={first}
          onChange={e => setFirst(e.target.value)}
          onKeyDown={e => e.key === "Enter" && submit()} autoFocus />
        <input className="input" placeholder="Last Name" value={last}
          onChange={e => setLast(e.target.value)}
          onKeyDown={e => e.key === "Enter" && submit()} />
        {err && <p className="err-text">{err}</p>}
        <button className="btn-black" onClick={submit}>Get Started</button>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd, onView }) {
  return (
    <div className="card">
      <div className="card-img-wrap">
        <img className="card-img" src={product.img} alt={product.name}
          onError={e => { e.target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80"; }} />
        <span className="cat-badge">{product.cat}</span>
      </div>
      <div className="card-body">
        <div className="card-name">{product.name}</div>
        <div className="card-price">${product.price.toLocaleString()}</div>
        <div className="card-actions">
          <button className="btn-ghost" onClick={() => onView(product)}>Details</button>
          <button className="add-btn" onClick={() => onAdd(product)}>+</button>
        </div>
      </div>
    </div>
  );
}

function ProductDetail({ product, onClose, onAdd }) {
  if (!product) return null;
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="detail-modal">
        <button className="close-btn" onClick={onClose}>✕</button>
        <div className="detail-grid">
          <div className="detail-img-wrap">
            <img className="detail-img" src={product.img} alt={product.name}
              onError={e => { e.target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80"; }} />
          </div>
          <div className="detail-info">
            <span className="cat-badge">{product.cat}</span>
            <h2 className="detail-name">{product.name}</h2>
            <div className="detail-price">${product.price.toLocaleString()}</div>
            <p className="detail-desc">{product.desc}</p>
            <div className="section">
              <div className="section-title">Pros</div>
              {product.pros.map((p, i) => (
                <div key={i} className="pro-item">
                  <span className="pro-check">✓</span>{p}
                </div>
              ))}
            </div>
            <div className="section">
              <div className="section-title">Specifications</div>
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="spec-row">
                  <span className="spec-key">{k}</span>
                  <span className="spec-val">{v}</span>
                </div>
              ))}
            </div>
            <button className="btn-black" onClick={() => { onAdd(product); onClose(); }}>
              Add to Cart — ${product.price.toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart({ items, onClose, onInc, onDec, onCheckout }) {
  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="cart-panel">
        <div className="cart-header">
          <span className="cart-title">Cart ({items.reduce((s, i) => s + i.qty, 0)})</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <img className="cart-thumb" src={item.img} alt={item.name}
                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=60&q=60"; }} />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${(item.price * item.qty).toLocaleString()}</div>
                  </div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => onDec(item.id)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onInc(item.id)}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="total-row">
                <span>Total</span>
                <span className="total-amt">${total.toLocaleString()}</span>
              </div>
              <button className="btn-black" onClick={onCheckout}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PaymentModal({ total, savedCard, onSuccess, onClose }) {
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState(""); 
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const formatCard = raw => {
    const digits = raw.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1-");
  };

  const formatExpiry = raw => {
    const d = raw.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };


  const submit = () => {
    if (savedCard) { setDone(true); return; }
    const rawCard = card.replace(/-/g, "");
    if (!name.trim()) { setErr("Cardholder name is required"); return; }
    if (rawCard.length !== 16) { setErr("Card number must be exactly 16 digits"); return; }
    if (expiry.length < 5) { setErr("Invalid expiry date (MM/YY)"); return; }
    if (cvv.length !== 3) { setErr("CVV must be exactly 3 digits"); return; }
    setErr("");
    setDone(true);
  };

  if (done) return (
    <div className="overlay">
      <div className="modal success-wrap">
        <div className="success-check">✓</div>
        <h2 className="success-title">Transaction Successful</h2>
        <p className="success-sub">
          Payment of <strong>${total.toLocaleString()}</strong> has been processed
        </p>
        {!savedCard && <p className="success-note">Your card has been saved for future purchases</p>}
        <button className="btn-black" onClick={onSuccess}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Payment</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="total-badge">Total: ${total.toLocaleString()}</div>

        {savedCard ? (
          <>
            <div className="saved-card-label">Saved Card</div>
            <div className="saved-card-box">
              <div className="saved-card-num">.... .... .... {savedCard.slice(-4)}</div>
            </div>
            <button className="btn-black" onClick={submit}>Confirm Payment</button>
          </>
        ) : (
          <>
            <label className="label">Cardholder Name</label>
            <input
              className="input"
              placeholder="JOHN DOE"
              value={name}
              onChange={e => setName(e.target.value.toUpperCase())}
              maxLength={30}
            />

            <label className="label">Card Number</label>
            <input
              className="input"
              placeholder="XXXX-XXXX-XXXX-XXXX"
              value={card}
              onChange={e => setCard(formatCard(e.target.value))}
              maxLength={19}
            />

            <div className="two-col">
              <div>
                <label className="label">Expiry</label>
                <input
                  className="input"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={e => setExpiry(formatExpiry(e.target.value))}
                  maxLength={5}
                />
              </div>
              <div>
                <label className="label">CVV</label>
                <input
                  className="input"
                  type="password"
                  placeholder="***"
                  value={cvv}
                  onChange={e => {
                    const digits = e.target.value.replace(/\D/g, "");
                    if (digits.length <= 3) setCvv(digits);
                  }}
                  maxLength={3}
                  inputMode="numeric"
                />
              </div>
            </div>

            {err && <p className="err-text">{err}</p>}
            <button className="btn-black" onClick={submit}>
              Pay ${total.toLocaleString()}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [detail, setDetail] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showPay, setShowPay] = useState(false);
  const [savedCard, setSavedCard] = useState(null);

  const filtered = useMemo(() =>
    PRODUCTS.filter(p =>
      (cat === "All" || p.cat === cat) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    ), [cat, search]);

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const addToCart = p => setCart(c => {
    const ex = c.find(x => x.id === p.id);
    return ex ? c.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }];
  });

  const inc = id => setCart(c => c.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x));
  const dec = id => setCart(c => {
    const ex = c.find(x => x.id === id);
    if (ex.qty === 1) return c.filter(x => x.id !== id);
    return c.map(x => x.id === id ? { ...x, qty: x.qty - 1 } : x);
  });

  const handleSuccess = () => {
    if (!savedCard) setSavedCard("0000000000004589");
    setCart([]);
    setShowPay(false);
    setShowCart(false);
  };

  if (!user) return <AuthModal onRegister={(f, l) => setUser({ first: f, last: l })} />;

  return (
    <div className="app">
      {}
      <nav className="nav">
        <div className="nav-logo">MC</div>
        <div className="search-wrap">
          <input className="search-input" placeholder="Search products…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="nav-right">
          <button className="cart-btn" onClick={() => setShowCart(true)}>
            🛒{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <div className="avatar" title={`${user.first} ${user.last}`}>
            {getInitials(user.first, user.last)}
          </div>
        </div>
      </nav>

      {}
      <div className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">New Season 2025</p>
          <h1 className="hero-title">The Future<br />of Tech</h1>
          <p className="hero-sub">104 premium electronics. Curated for the discerning.</p>
          <button className="btn-black"
            style={{ width: "auto", padding: "14px 32px" }}
            onClick={() => document.getElementById("grid").scrollIntoView({ behavior: "smooth" })}>
            Shop Now
          </button>
        </div>
        <div className="hero-visual">
          <div className="hero-circle" />
        </div>
      </div>

      {}
      <div className="cats">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={c === cat ? "cat-active" : "cat-btn"}>
            {c}
          </button>
        ))}
      </div>

      {}
      <div className="count-line" id="grid">
        {filtered.length} products{cat !== "All" ? ` in ${cat}` : ""}
        {search ? ` matching "${search}"` : ""}
      </div>

      {}
      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} onView={setDetail} />
        ))}
      </div>

      {}
      <footer className="footer">
        <div className="footer-logo">MC</div>
        <p className="footer-text">© 2025 Mobile Center. All rights reserved.</p>
      </footer>

      {}
      {detail && (
        <ProductDetail product={detail} onClose={() => setDetail(null)} onAdd={addToCart} />
      )}
      {showCart && (
        <Cart items={cart} onClose={() => setShowCart(false)}
          onInc={inc} onDec={dec}
          onCheckout={() => { setShowCart(false); setShowPay(true); }} />
      )}
      {showPay && (
        <PaymentModal total={cartTotal} savedCard={savedCard}
          onSuccess={handleSuccess}
          onClose={() => setShowPay(false)} />
      )}
    </div>
  );
}
 