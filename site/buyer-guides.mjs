import { business } from './catalogue.mjs';
import { panels, quoteUrl, section } from './components.mjs';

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

export const coreNames = section('Plastic core pipe, plastic tube or roll core?', `<div class="two-col"><div class="reading-copy"><p>Buyers use different names for the same product: plastic core pipe, plastic core tube, winding core, roll core or paper tube replacement. We make plastic cores to your measurements, so the name matters less than the size.</p><p>A &#8220;3-inch core&#8221; normally means an inside diameter of about 76 mm, chosen to fit a 3-inch shaft. Measure your shaft or present core before ordering, because a small difference can affect the fit.</p></div><div class="reading-copy"><h3>Paper core or plastic core?</h3><p>A paper core usually costs less to buy and suits single use. A plastic core is not softened by moisture and may be reused, which can suit rolls that are stored, handled or returned often. Compare the cost over the number of times you will use it.</p></div></div>`, { eyebrow: 'Names & sizes', id: 'plastic-core-pipe' });
