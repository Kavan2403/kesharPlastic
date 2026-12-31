import { business, coreFacts } from './catalogue.mjs';
import { media, panels, quoteUrl, section } from './components.mjs';

// Answers to the questions buyers actually search for. General pipe facts only:
// owner-specific ranges, prices and grades belong in catalogue.mjs once confirmed.
export const address = `${business.street}, ${business.locality}`;

function dataTable(caption, columns, rows, note) {
  return `<div class="table-wrap"><table class="size-table">
    <caption>${caption}</caption>
    <thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>${note ? `<p class="data-note">${note}</p>` : ''}`;
}

export const metricSizes = [20, 25, 32, 40, 50, 63, 75, 90, 110, 125, 140, 160, 180, 200, 250, 315];
export const inches = mm => (mm / 25.4).toFixed(2);

export function hdpeSizeTable() {
  return dataTable('HDPE pipe sizes: outside diameter in mm and inches', ['Outside diameter (mm)', 'Exact inches', 'Usual format'],
    metricSizes.map(mm => [`${mm} mm`, `${inches(mm)} in`, mm <= 110 ? 'Coil or straight length' : 'Straight length']),
    'HDPE pipe is sized by outside diameter in millimetres. Shops also use rounded inch names, and these differ between sellers, so please confirm the size in mm. This is a general guide, not a stock list. Need another size? Ask us.');
}

export function metricChart() {
  return dataTable('PVC and HDPE pipe outside diameter: mm to inches', ['Outside diameter (mm)', 'Exact inches'],
    metricSizes.map(mm => [`${mm} mm`, `${inches(mm)} in`]),
    'Exact conversion at 25.4 mm to the inch. The inch name used in a shop is a rounded trade name and can differ from the measured size.');
}

export const hdpeBuying = section('HDPE pipe size chart in mm and inches.', hdpeSizeTable(), { eyebrow: 'Size chart', intro: 'Use the chart to match your existing pipe, then send us the size and length you need.', id: 'hdpe-size-chart' })
  + section('Which HDPE pressure class do you need?', panels([
    { title: 'PN 6, PN 10 and PN 16', text: 'PN is the pressure rating in bar. One bar is about 1 kg/cm&#178;, so a buyer asking for 6 kg pipe usually means PN 6. For the same size and grade, a higher PN has a thicker wall.' },
    { title: 'PE 63, PE 80 and PE 100', text: 'These are material grades. A stronger grade can carry the same pressure with a thinner wall. If your tender or project names a grade, include it in your enquiry.' },
  ]) , { eyebrow: 'Pressure & grade', tone: 'muted-section', id: 'hdpe-pressure' })
  + section('What decides the HDPE pipe price?', panels([
    { title: 'The pipe itself', text: 'Size, pressure class and grade set how much material is in every metre. In the same grade, a 110 mm PN 10 pipe uses more material than a 110 mm PN 6 pipe.', bullets: ['Outside diameter in mm', 'PN or kg pressure class', 'Material grade, if specified'] },
    { title: 'Your order', text: 'Tell us if you want the rate per metre, per 20-foot length or for a full roll. We will quote for your quantity and delivery location.', bullets: ['Coil or straight length', 'Total metres required', 'Delivery location'] },
  ]) + `<p class="guide-action"><a class="text-link" href="${quoteUrl('hdpe')}">Ask for the current HDPE pipe price <span aria-hidden="true">&#8594;</span></a></p>`, { eyebrow: 'Price', id: 'hdpe-price' })
  + section('Where HDPE pipe is used.', panels([
    { title: 'Farm irrigation', text: 'For an underground main line or a surface line from the pump. Share the route length, pump details and number of outlets.' },
    { title: 'Water supply', text: 'For drinking water, state that clearly in your enquiry so the pipe offered is specified for it.' },
    { title: 'Borewell', text: 'Share the bore depth, pump details and delivery size. The pipe must be suitable for the depth, load and pressure.' },
    { title: 'Projects and tenders', text: 'Send the size, PN, grade, standard and documents your project asks for, along with the quantity.' },
  ], 'industry-grid'), { eyebrow: 'Applications', tone: 'muted-section' });

export const blackBuying = section('Black pipe rolls and straight lengths.', panels([
    { title: '2, 3 and 4-inch black pipe rolls', text: 'Made as continuous coils up to 100 metres, so a long run needs fewer joints. Tell us the total metres you need.', bullets: ['2-inch black pipe roll', '3-inch black pipe roll', '4-inch black pipe roll'] },
    { title: '5, 6, 8 and 10-inch black pipes', text: 'Made in larger sizes with a maximum length of 20 feet. Confirm the length and quantity with your order.', bullets: ['Lengths up to 20 feet', 'Larger diameters for industrial use', 'Share a drawing if the fit matters'] },
  ]), { eyebrow: 'Rolls & lengths', id: 'black-pipe-rolls' })
  + section('Buying black pipe for a farm or water line?', `<div class="guidance-panel"><p>Black plastic pipe is often called kala pipe or kali pipe, and many farmers ask for it for agriculture and water lines. Before you order, tell us the pump details, route length and pressure the line must carry. If your line needs a stated pressure class such as PN 6, we also supply <a href="hdpe-pipes-ahmedabad.html">HDPE pipes in all sizes</a>.</p></div>`, { eyebrow: 'Agriculture & water', tone: 'muted-section', id: 'black-pipe-farm' })
  + section('What decides the black pipe price?', `<div class="guidance-panel"><p>The price depends on the trade size, wall thickness, length and total quantity. Tell us if you want the rate per metre, per 20-foot length or for a full roll, and we will quote for your order.</p><a class="text-link" href="${quoteUrl('black')}">Ask for the current black pipe price</a></div>`, { eyebrow: 'Price', id: 'black-pipe-price' });

export const pvcClasses = [[1, '2.5'], [2, '4'], [3, '6'], [4, '8'], [5, '10'], [6, '12.5']];
export const pvcBuying = section('PVC pipe pressure classes: 4 kg, 6 kg and more.', dataTable('Pressure classes for PVC water pipes under IS 4985', ['Class', 'Working pressure', 'What buyers call it'],
    pvcClasses.map(([number, kg]) => [`Class ${number}`, `${kg} kg/cm&#178;`, `${kg} kg pipe`]),
    'Working pressure at normal water temperature. In the same size, a higher class has a thicker wall. This table explains the names; it is not a stock list. Confirm the class for your pump and route before ordering.'), { eyebrow: 'Pressure class', intro: 'A 4 kg and a 6 kg pipe can look the same from outside. The class printed on the pipe tells you the difference.', id: 'pvc-class' })
  + section('PVC pipes for agriculture, contractors and projects.', panels([
    { title: 'Agriculture PVC pipe', text: 'For an underground line from the borewell or canal to the field. Share the pump details, route length and pipe size you use now.', bullets: ['2, 2.5, 3 and 4-inch enquiries', 'Pressure class for your pump', 'Fittings for bends and outlets'] },
    { title: 'Contractor and project supply', text: 'Send the bill of quantities with size, class, standard and brand if one is specified. We confirm availability with the quotation.', bullets: ['Size and class for each line', 'Total metres or lengths', 'Delivery location and timing'] },
  ]), { eyebrow: 'Applications', tone: 'muted-section' })
  + section('What decides the PVC pipe price?', `<div class="guidance-panel"><p>Size, pressure class, brand and quantity decide the rate. PVC pipe is often priced per 20-foot length, so check that you are comparing the same size, class and length. Ask us for the current rate for your list.</p><div class="link-row"><a href="${quoteUrl('pvc')}">Ask for the current PVC pipe price</a><a href="pipe-size-guide.html#mm-inch-chart">See the mm to inch size chart</a></div></div>`, { eyebrow: 'Price', id: 'pvc-price' });

export const pvcHdpeTable = section('PVC and HDPE pipe: the main differences.', dataTable('PVC compared with HDPE for irrigation and water lines', ['Compare', 'PVC pipe', 'HDPE pipe'], [
    ['Shape', 'Rigid, in straight lengths', 'Flexible; smaller sizes come in coils'],
    ['Joints', 'Solvent cement or rubber ring', 'Heat fusion, electrofusion or compression fittings'],
    ['Tools', 'Small sizes can be joined with simple tools', 'Fusion joints need a machine and a trained operator'],
    ['Route', 'Suits straight runs, with fittings at bends', 'Can follow gentle curves with fewer joints'],
    ['Sunlight', 'Protect or bury it; long exposure makes it brittle', 'Black pipe made for outdoor use resists sunlight better'],
    ['Cost', 'Often lower per metre in small sizes', 'Fewer joints can save work on long runs'],
  ], 'General guidance. The right choice depends on the pressure, route, ground and joints in your project. Compare quotes for the same size and pressure class.'), { eyebrow: 'Side by side', id: 'pvc-hdpe-difference' });

export const farmCost = section('What affects the cost of an underground farm pipeline?', panels([
    { title: 'Length and route', text: 'Total distance, bends, outlets, and any road or canal the line must cross.' },
    { title: 'Pipe size and class', text: 'The diameter and pressure class must suit your pump and the area you water.' },
    { title: 'Ground and depth', text: 'Hard or stony ground and a deeper trench need more machine time.' },
    { title: 'Site access', text: 'The trencher needs a clear way in. Standing crops, trees and buried lines affect the plan.' },
  ], 'industry-grid'), { eyebrow: 'Cost', id: 'farm-pipeline-cost' });

const coreQuote = 'contact.html?product=cores#quote-form';

// Outside diameters in inches, within the owner-confirmed range.
export const coreBores = [3, 4, 5, 6, 8];

export const corePhotos = `<div class="gallery-grid"><article>${media('paperCoreRoll')}<h3>Paper core: pressed flat</h3><p>This core has lost its round shape inside the roll. A flat core will not go back on a shaft easily, and the layers around it have moved too.</p></article><article>${media('plasticCoreRoll')}<h3>Plastic core: still round</h3><p>This core has kept its round opening in a stacked roll, so a shaft can still go through it.</p></article></div><p class="data-note">Photos of two different tarpaulin rolls, not a laboratory test. Results depend on the core wall, roll weight and storage.</p>`;

export const coreProof = section('See the difference in a tarpaulin roll.', corePhotos, { eyebrow: 'Real photos', intro: 'Same trade, same kind of roll. One has a paper core and the other has a plastic core.', tone: 'muted-section', id: 'paper-vs-plastic-photos' });

export const coreComparison = section('Paper core or plastic core?', dataTable('Paper core compared with plastic core for winding and packing', ['Compare', 'Paper core', 'Plastic core'], [
    ['Moisture', 'Absorbs moisture, which can change its size and weaken it', 'Does not soften in rain or humid storage'],
    ['Reuse', 'Often used once, then recycled or thrown away', `Used again and again, usually for about ${coreFacts.serviceLife} depending on usage`],
    ['Dust', 'Cut ends and worn surfaces can shed paper fibre', 'No paper fibre on the wound material'],
    ['Strength', 'Depends on the paper grade and wall, and falls when damp', 'Depends on the plastic and wall; a thin wall can still bend'],
    ['Price', 'Usually lower for each piece', 'Usually higher for each piece, so reuse matters'],
    ['Best for', 'One-way rolls kept dry, where the core does not come back', 'Reuse, damp storage, rough handling and long protection'],
  ], 'General guidance, not a test result. The right wall, material and fit depend on your roll weight, winding tension and temperature.'), { eyebrow: 'Side by side', intro: 'A paper core is a good product when the roll stays dry and the core is used once. Plastic starts to make sense when the core gets wet, damaged or used again.', id: 'paper-core-vs-plastic-core' });

export const coreSwitch = section('Businesses already using plastic cores.', panels([
    { title: 'Tarpaulin: moved from paper', text: 'Many of our tarpaulin customers used paper cores before and have changed to plastic cores.' },
    { title: 'Insulators: moved from paper', text: 'Many insulator businesses we supply have also changed from paper tubes to plastic tubes for packing.' },
    { title: 'Fabric: a long-time choice', text: 'Plastic cores are not new in fabric. Our customers in this trade have used them for a long time.' },
  ], 'service-grid'), { eyebrow: 'From our customers', id: 'changed-to-plastic-cores' });

export const coreFilm = section('Plastic cores for film, tape and label rolls.', `<div class="two-col"><div class="reading-copy"><p>We also make plastic cores for film, tape and label rolls. These materials are thin, so a rough, damp or uneven core can mark the first layers and waste material.</p><p>A plastic core leaves no paper fibre on the roll and does not swell in a humid store. If your rolls go out to customers and the cores never return, compare the price with paper first.</p></div><div class="reading-copy core-list"><h3>What to send us</h3><ul><li>Inside diameter that fits your shaft</li><li>Outside diameter and the tolerance you need</li><li>Core length or slit width</li><li>Roll weight and quantity</li></ul><a class="text-link" href="${coreQuote}">Ask about film, tape or label cores</a></div></div>`, { eyebrow: 'Film, tape & labels', tone: 'muted-section', id: 'film-tape-label-cores' });

export const coreCost = section('Is a plastic core cheaper than a paper core?', `<div class="two-col"><div class="reading-copy"><p>Not for a single use. A plastic core normally costs more to buy, so compare the cost of <strong>each use</strong>, not the price of each piece.</p><p><strong>Cost per use = core price &#247; number of times it is used, plus the cost of bringing it back.</strong></p><p>Our plastic cores are usually used for about ${coreFacts.serviceLife}, depending on usage. For example, a core used once a week for that time is used about 35 to 50 times.</p><p>If your cores stay inside the factory, the return cost is small and the saving can come sooner. If every roll leaves with a customer and the core never returns, a paper core may be the better buy.</p></div><div class="reading-copy core-list"><h3>Count these paper core costs too</h3><ul><li>Cores bent or crushed before they are used</li><li>Damp cores that no longer fit the shaft</li><li>Material wasted near a damaged core</li><li>Space needed to keep cores dry</li><li>Buying and disposing of cores every month</li></ul><a class="text-link" href="${coreQuote}">Send your paper core size for a plastic core price</a></div></div>`, { eyebrow: 'Cost per use', id: 'plastic-core-cost' });

export const coreNames = section('Match your present paper core size.', `<div class="two-col"><div>${dataTable('Our plastic core sizes: outside diameter in inches and mm', ['Outside diameter', 'Exact mm'],
    coreBores.map(size => [`${size} inch`, `${(size * 25.4).toFixed(1)} mm`]),
    `We make plastic cores from ${coreFacts.sizeRange} outside diameter. These are exact conversions; ask about sizes in between. Inside diameter and thickness are made to your requirement.`)}</div><div class="reading-copy core-list" id="plastic-core-pipe"><p>A &#8220;3-inch paper core&#8221; is usually named by its <strong>inside</strong> diameter, about 76 mm, because that part fits the shaft. Our sizes are <strong>outside</strong> diameters, so please send both. Measure:</p><ol><li>Inside diameter, at both ends, to fit your shaft</li><li>Outside diameter</li><li>Full length, which we make to your requirement</li></ol><p>Tell us the roll weight as well. The wall thickness is chosen for your roll and usage, so it does not have to match your paper core.</p><p>You may know the product as a paper pipe, paper tube, core pipe, winding core or roll core. The name matters less than these measurements.</p></div></div>`, { eyebrow: 'Sizes', tone: 'muted-section', id: 'paper-core-size' });
