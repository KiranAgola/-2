import React, { useRef, useState } from 'react';
import { QuestionItem } from '../types';
import { Printer, Download, ArrowLeft } from 'lucide-react';
import { exportElementToPDF } from '../utils/pdfExport';

interface FullPaperViewProps {
  questions: QuestionItem[];
  studentName?: string;
  schoolName?: string;
  date?: string;
  onBack: () => void;
}

export const FullPaperView: React.FC<FullPaperViewProps> = ({
  questions,
  studentName = '',
  schoolName = '',
  date = '',
  onBack
}) => {
  const paperRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = async () => {
    if (!paperRef.current) return;
    setIsExporting(true);

    try {
      const filename = `Dhoran5_Math_Baseline_Paper_${studentName ? studentName.replace(/\s+/g, '_') : 'Test'}.pdf`;
      await exportElementToPDF(paperRef.current, filename);
    } catch (err) {
      console.error('PDF generation failed', err);
      alert('PDF બનાવવામાં સમસ્યા આવી. કૃપા કરીને પ્રિન્ટ (Ctrl+P) નો ઉપયોગ કરો.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      
      {/* Action Header bar (no-print) */}
      <div className="no-print bg-slate-900 text-white rounded-2xl p-4 shadow-lg mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" /> પાછા જાઓ
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow transition"
          >
            <Printer className="w-4 h-4" /> પ્રિન્ટ કરો
          </button>
          
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow transition disabled:opacity-50"
          >
            <Download className="w-4 h-4" /> {isExporting ? 'PDF બની રહ્યું છે...' : 'PDF ડાઉનલોડ કરો'}
          </button>
        </div>
      </div>

      {/* Main Paper Document Container */}
      <div 
        ref={paperRef}
        className="bg-white text-slate-900 p-8 sm:p-12 shadow-2xl rounded-2xl border border-slate-300 font-sans print:p-0 print:shadow-none print:border-none"
      >
        
        {/* Header Section */}
        <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
          <h1 className="font-baloo text-2xl sm:text-3xl font-extrabold tracking-wide mb-1">
            બેઝલાઈન સર્વે પ્રશ્નાવલી
          </h1>
          <h2 className="font-baloo text-xl font-bold text-slate-800">
            ધોરણ – 5 (ગણિત)
          </h2>
        </div>

        {/* Student Meta Details Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 text-sm font-semibold mb-6 pb-4 border-b border-slate-300">
          <div className="sm:col-span-7">
            વિદ્યાર્થીનું નામ: <span className="border-b-2 border-dashed border-slate-400 px-2 font-bold">{studentName || '................................................................'}</span>
          </div>
          <div className="sm:col-span-5 sm:text-right">
            શાાળાનું નામ: <span className="border-b-2 border-dashed border-slate-400 px-2 font-bold">{schoolName || '...........................................'}</span>
          </div>
          <div className="sm:col-span-12 text-right">
            તારીખ: <span className="border-b-2 border-dashed border-slate-400 px-2 font-bold">{date || '........................'}</span>
          </div>
        </div>

        {/* --- PAGE 1: Q1, Q2, Q3 --- */}

        {/* પ્રશ્ન- 1 */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 1 વિદ્યાર્થીને આપેલ સંખ્યા વંચાવો અને આ સિવાયની 1 થી 100 સુધીની કોઈ પણ પાંચ સંખ્યા નીચે આપેલ ખાનામાં લખાવો.
          </h3>

          <div className="overflow-x-auto my-3">
            <table className="w-full border-collapse border-2 border-slate-800 text-center text-sm font-bold">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-800">
                  <th className="border-r-2 border-slate-800 p-2 w-24">ક્રમ</th>
                  <th className="p-2" colSpan={5}>સંખ્યા</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">
                    (1)<br /><span className="text-[10px] text-slate-600">(ટ્રેકર વિધાન નં. 2, 3)</span>
                  </td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">19</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">43</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">29</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">34</td>
                  <td className="p-3 font-baloo text-xl">49</td>
                </tr>
                <tr className="border-b-2 border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">
                    (2)<br /><span className="text-[10px] text-slate-600">(ટ્રેકર વિધાન નં. 4)</span>
                  </td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">69</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">94</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">89</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">75</td>
                  <td className="p-3 font-baloo text-xl">59</td>
                </tr>
                <tr>
                  <td className="border-r-2 border-slate-800 p-2 text-xs font-normal" colSpan={6}>
                    સંખ્યા (ટ્રેકર વિધાન નં. 2, 3, 4) [વિદ્યાર્થીની 5 નવી સંખ્યાઓ માટે]
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* પ્રશ્ન- 2 */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 2 માગ્યા મુજબ જવાબ લખો.
          </h3>
          <div className="space-y-3 text-sm font-semibold pl-2">
            <div className="flex justify-between items-center">
              <span>(3) સડસઠને અંકમાં લખો. ________</span>
              <span className="text-xs text-slate-600 font-normal">[ટ્રેકર વિધાન નં. 4]</span>
            </div>
            <div className="flex justify-between items-center">
              <span>(4) 89 ને શબ્દોમાં લખો. ________________________</span>
              <span className="text-xs text-slate-600 font-normal">[ટ્રેકર વિધાન નં. 4]</span>
            </div>
            <div className="flex justify-between items-center">
              <span>(5) 92 માં લીટી કરેલ અંક (<u>9</u>) ની સ્થાનકિંમત ________ છે.</span>
              <span className="text-xs text-slate-600 font-normal">[ટ્રેકર વિધાન નં. 4]</span>
            </div>
          </div>
        </div>

        {/* પ્રશ્ન- 3 */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 3 વિદ્યાર્થીને આપેલ સંખ્યા વંચાવો અને આ સિવાયની 101 થી 999 સુધીની કોઈ પણ પાંચ સંખ્યા નીચે આપેલ ખાનામાં લખાવો.
          </h3>
          <div className="overflow-x-auto my-3">
            <table className="w-full border-collapse border-2 border-slate-800 text-center text-sm font-bold">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-800">
                  <th className="border-r-2 border-slate-800 p-2 w-24">ક્રમ</th>
                  <th className="p-2" colSpan={5}>સંખ્યા</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">(6)<br />(ટ્રેકર નં. 5)</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">339</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">408</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">270</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">481</td>
                  <td className="p-3 font-baloo text-xl">165</td>
                </tr>
                <tr className="border-b-2 border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">(7)<br />(ટ્રેકર નં. 5)</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">979</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">635</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">529</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">706</td>
                  <td className="p-3 font-baloo text-xl">871</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGE BREAK FOR PRINT */}
        <div className="page-break my-6 border-b-2 border-slate-200"></div>

        {/* --- PAGE 2: Q4, Q5, Q6, Q7 --- */}

        {/* પ્રશ્ન- 4 */}
        <div className="mb-8 pt-4">
          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 4 માગ્યા મુજબ જવાબ લખો.
          </h3>
          <div className="space-y-3 text-sm font-semibold pl-2">
            <div className="flex justify-between">
              <span>(8) સાતસો સાતને અંકમાં લખો. ________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 5]</span>
            </div>
            <div className="flex justify-between">
              <span>(9) 669 ને શબ્દોમાં લખો. ________________________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 5]</span>
            </div>
            <div className="flex justify-between">
              <span>(10) 800 એટલે 100 નાં ________ જૂથ બને.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 5]</span>
            </div>
            <div className="flex justify-between">
              <span>(11) 8<u>4</u>2 માં લીટી કરેલ અંકની સ્થાનકિંમત ________ છે.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 5]</span>
            </div>
            <div className="flex justify-between">
              <span>(12) 770 ની તરત પહેલાંની સંખ્યા ________ છે.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 5]</span>
            </div>
          </div>
        </div>

        {/* પ્રશ્ન- 5 */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 5 વિદ્યાર્થીને આપેલ સંખ્યા વંચાવો અને આ સિવાયની 1000 થી 9999 સુધીની કોઈ પણ પાંચ સંખ્યા નીચે આપેલા ખાનામાં લખાવો.
          </h3>
          <div className="overflow-x-auto my-3">
            <table className="w-full border-collapse border-2 border-slate-800 text-center text-sm font-bold">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-800">
                  <th className="border-r-2 border-slate-800 p-2 w-24">ક્રમ</th>
                  <th className="p-2" colSpan={5}>સંખ્યા</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">(13)<br />(ટ્રેકર નં. 6)</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">1004</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">2050</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">4652</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">3292</td>
                  <td className="p-3 font-baloo text-xl">5000</td>
                </tr>
                <tr className="border-b-2 border-slate-800">
                  <td className="border-r-2 border-slate-800 p-2 bg-slate-50 text-xs font-normal">(14)<br />(ટ્રેકર નં. 6)</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">5319</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">8620</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">7699</td>
                  <td className="border-r border-slate-800 p-3 font-baloo text-xl">6004</td>
                  <td className="p-3 font-baloo text-xl">9091</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* પ્રશ્ન- 6 */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 6 માગ્યા મુજબ જવાબ લખો.
          </h3>
          <div className="space-y-3 text-sm font-semibold pl-2">
            <div className="flex justify-between">
              <span>(15) છ હજાર બારને અંકમાં લખો. ________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 6]</span>
            </div>
            <div className="flex justify-between">
              <span>(16) 5593 ને શબ્દોમાં લખો. ______________________________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 6]</span>
            </div>
            <div className="flex justify-between">
              <span>(17) 1000 એટલે 100 નાં ________ જૂથ બને.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 6]</span>
            </div>
            <div className="flex justify-between">
              <span>(18) <u>9</u>467 માં 9 ની સ્થાનકિંમત ________ છે.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 6]</span>
            </div>
            <div className="flex justify-between">
              <span>(19) 9568 ની તરત પહેલાંની સંખ્યા ________ છે.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર વિધાન નં. 6]</span>
            </div>
          </div>
        </div>

        {/* પ્રશ્ન- 7: સરવાળા કરો */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-4">
            પ્રશ્ન- 7 સરવાળા કરો.
          </h3>
          <div className="grid grid-cols-5 gap-4 text-center font-baloo font-bold text-xl">
            {/* 20 */}
            <div className="border border-slate-300 p-3 rounded-lg">
              <span className="text-xs text-slate-500 font-sans block mb-1">(20) [ટ્રેકર 10]</span>
              <div className="text-right inline-block">
                <div>47</div>
                <div className="border-b-2 border-slate-900">+ 46</div>
                <div className="h-6 mt-1"></div>
              </div>
            </div>
            {/* 21 */}
            <div className="border border-slate-300 p-3 rounded-lg">
              <span className="text-xs text-slate-500 font-sans block mb-1">(21) [ટ્રેકર 11]</span>
              <div className="text-right inline-block">
                <div>143</div>
                <div className="border-b-2 border-slate-900">+ 352</div>
                <div className="h-6 mt-1"></div>
              </div>
            </div>
            {/* 22 */}
            <div className="border border-slate-300 p-3 rounded-lg">
              <span className="text-xs text-slate-500 font-sans block mb-1">(22) [ટ્રેકર 12]</span>
              <div className="text-right inline-block">
                <div>782</div>
                <div className="border-b-2 border-slate-900">+ 168</div>
                <div className="h-6 mt-1"></div>
              </div>
            </div>
            {/* 23 */}
            <div className="border border-slate-300 p-3 rounded-lg">
              <span className="text-xs text-slate-500 font-sans block mb-1">(23) [ટ્રેકર 14]</span>
              <div className="text-right inline-block">
                <div>2404</div>
                <div className="border-b-2 border-slate-900">+ 658</div>
                <div className="h-6 mt-1"></div>
              </div>
            </div>
            {/* 24 */}
            <div className="border border-slate-300 p-3 rounded-lg">
              <span className="text-xs text-slate-500 font-sans block mb-1">(24) [ટ્રેકર 14]</span>
              <div className="text-right inline-block">
                <div>4702</div>
                <div className="border-b-2 border-slate-900">+ 2699</div>
                <div className="h-6 mt-1"></div>
              </div>
            </div>
          </div>
        </div>

        {/* PAGE BREAK FOR PRINT */}
        <div className="page-break my-6 border-b-2 border-slate-200"></div>

        {/* --- PAGE 3 & 4: Q8 to Q13 --- */}

        {/* પ્રશ્ન- 8 & 9 & 10 */}
        <div className="mb-8 pt-4">
          <h3 className="font-bold text-base mb-2 flex justify-between">
            <span>પ્રશ્ન- 8 કોયડો ઉકેલો.</span>
            <span className="text-xs text-slate-600 font-normal">[ટ્રેકર વિધાન- 49]</span>
          </h3>
          <p className="text-sm leading-relaxed mb-4">
            (25) એક દુકાનમાં 82.500 કિલોગ્રામ કેરી હતી. તેમાંથી 53.500 કિલોગ્રામ કેરી વેચાઈ ગઈ. તો હવે દુકાનમાં કેટલા કિલોગ્રામ કેરી બાકી રહી હશે?
          </p>
          <div className="h-16 border-b border-dashed border-slate-300 mb-6"></div>

          <h3 className="font-bold text-base mb-4">
            પ્રશ્ન- 9 બાદબાકી કરો.
          </h3>
          <div className="grid grid-cols-5 gap-3 text-center font-baloo font-bold text-xl mb-6">
            <div className="border border-slate-300 p-2 rounded">(26) [17]<br />75 - 68</div>
            <div className="border border-slate-300 p-2 rounded">(27) [18]<br />764 - 213</div>
            <div className="border border-slate-300 p-2 rounded">(28) [19]<br />202 - 145</div>
            <div className="border border-slate-300 p-2 rounded">(29) [20]<br />5882 - 3460</div>
            <div className="border border-slate-300 p-2 rounded">(30) [21]<br />4023 - 1257</div>
          </div>

          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 10 કોયડા ઉકેલો.
          </h3>
          <div className="space-y-4 text-sm">
            <div>
              <div className="flex justify-between font-semibold">
                <span>(31) એક ટ્રકમાં 8.275 કિગ્રા કેરી ભરેલી હતી. મહેસાણા ફળ બજારમાં 5.380 કિગ્રા કેરી ઉતારવામાં આવી. તો હવે ટ્રકમાં કેટલા કિગ્રા કેરી બાકી રહી હશે?</span>
                <span className="text-xs text-slate-600 whitespace-nowrap ml-2">[ટ્રેકર 49]</span>
              </div>
              <div className="h-12 border-b border-dashed border-slate-300"></div>
            </div>

            <div>
              <div className="flex justify-between font-semibold">
                <span>(32) એક અવકાશયાન લાંબી મુસાફરી પૂરી કરવા માટે કુલ 7380 મિનિટ હવામાં ઊડવાનું હતું. અવકાશયાને 4620 મિનિટની મુસાફરી પૂરી કરી લીધી. તો હવે અવકાશયાનને કેટલી મિનિટ હવામાં ઊડવાનું બાકી રહ્યું હશે?</span>
                <span className="text-xs text-slate-600 whitespace-nowrap ml-2">[ટ્રેકર 56]</span>
              </div>
              <div className="h-12 border-b border-dashed border-slate-300"></div>
            </div>
          </div>
        </div>

        {/* --- PAGE 4: Q11, Q12, Q13 --- */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-2 flex justify-between">
            <span>પ્રશ્ન- 11 પલાખાં સ્વરૂપે ઘડિયા પૂછો.</span>
            <span className="text-xs text-slate-600 font-normal">[ટ્રેકર વિધાન નં. 23, 24]</span>
          </h3>
          <p className="text-sm mb-4">
            (33) વિદ્યાર્થીઓને 1 થી 10 અને 11 થી 20 સુધીના ઘડિયા મૌખિક પલાખાં સ્વરૂપે પૂછવા.
          </p>

          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 12 ગુણાકાર કરો.
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center font-baloo font-bold text-sm mb-6">
            <div className="border p-2 rounded">(34) [27]<br />14 × 12</div>
            <div className="border p-2 rounded">(35) [28]<br />96 × 47</div>
            <div className="border p-2 rounded">(36) [29]<br />323 × 3</div>
            <div className="border p-2 rounded">(37) [30]<br />453 × 6</div>
            <div className="border p-2 rounded">(38) [31]<br />209 × 48</div>
            <div className="border p-2 rounded">(39) [32]<br />123 × 23</div>
            <div className="border p-2 rounded">(40) [33]<br />423 × 43</div>
          </div>

          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 13 કોયડા ઉકેલો.
          </h3>
          <div className="space-y-4 text-sm">
            <div>
              <div className="flex justify-between font-semibold">
                <span>(41) ગોપાલભાઈ પોતાની કારમાં 17 લિટર પેટ્રોલ પુરાવે છે, જો પેટ્રોલનો ભાવ પ્રતિલિટર ₹ 95 છે, તો તેમણે કેટલા રૂપિયા ચૂકવ્યા હશે?</span>
                <span className="text-xs text-slate-600">[ટ્રેકર 52]</span>
              </div>
              <div className="h-10 border-b border-dashed border-slate-300"></div>
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>(42) અનાજના એક વેપારીએ ખેડૂત પાસેથી 9 કિગ્રા મગફળી ખરીદી. જો મગફળીનો ભાવ 1 કિગ્રાના ₹ 127 હોય, તો વેપારીએ ખેડૂતને કુલ કેટલા રૂપિયા ચૂકવ્યા હશે?</span>
                <span className="text-xs text-slate-600">[ટ્રેકર 49]</span>
              </div>
              <div className="h-10 border-b border-dashed border-slate-300"></div>
            </div>
          </div>
        </div>

        {/* --- PAGE 5 & 6: Q14, Q15, Q16 --- */}
        <div className="mb-8">
          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 14 ભાગાકાર કરો.
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center font-baloo font-bold text-base mb-6">
            <div className="border p-3 rounded-lg">(43) 24 ÷ 6 <span className="text-xs font-normal text-slate-500 block">[ટ્રેકર 35]</span></div>
            <div className="border p-3 rounded-lg">(44) 529 ÷ 4 <span className="text-xs font-normal text-slate-500 block">[ટ્રેકર 36]</span></div>
            <div className="border p-3 rounded-lg">(45) 568 ÷ 12 <span className="text-xs font-normal text-slate-500 block">[ટ્રેકર 37]</span></div>
          </div>

          <h3 className="font-bold text-base mb-2">
            પ્રશ્ન- 15 કોયડા ઉકેલો.
          </h3>
          <div className="space-y-4 text-sm mb-6">
            <div>
              <div className="flex justify-between font-semibold">
                <span>(46) આરતીની સાઇકલ 10 મિનિટમાં 1 કિમી અંતર કાપે તો 610 મિનિટની મુસાફરી દરમિયાન તેની સાઇકલે કેટલું અંતર કાપ્યું હશે?</span>
                <span className="text-xs text-slate-600">[ટ્રેકર 56]</span>
              </div>
              <div className="h-10 border-b border-dashed border-slate-300"></div>
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>(47) એક માળીએ હાર બનાવવા માટે કુલ 738 ગુલાબના ફૂલ ભેગાં કર્યા છે. જો તે એક હારમાં 6 ગુલાબ પરોવે, તો તે કુલ કેટલા હાર બનાવી શકશે?</span>
                <span className="text-xs text-slate-600">[ટ્રેકર 36]</span>
              </div>
              <div className="h-10 border-b border-dashed border-slate-300"></div>
            </div>
          </div>

          <h3 className="font-bold text-base mb-3">
            પ્રશ્ન- 16 સૂચના મુજબ જવાબ લખો.
          </h3>
          <div className="space-y-3 text-sm font-semibold pl-2">
            <div className="flex justify-between">
              <span>(48) 130 મીટર અને 50 સેમીમાંથી 94 મીટર અને 15 સેમી બાદ કરતાં ________ મીટર અને ________ સેમી બાકી રહે.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર 41]</span>
            </div>
            <div className="flex justify-between">
              <span>(49) ₹ 10 ની 10 નોટ અને ₹ 500 ની 2 નોટ = ₹ ________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર 44]</span>
            </div>
            <div className="flex justify-between">
              <span>(50) 7 કિલોગ્રામ અને 500 ગ્રામ = ________ ગ્રામ.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર 49]</span>
            </div>
            <div className="flex justify-between">
              <span>(51) 126 લિટર અને 450 મિલીલીટરમાં 48 લિટર અને 550 મિલીલીટર ઉમેરતાં ________ લિટર ________ મિલીલીટર થાય.</span>
              <span className="text-xs text-slate-600">[ટ્રેકર 51]</span>
            </div>
            <div className="flex justify-between">
              <span>(52) જો ઘડિયાળમાં બપોરના 3:30 વાગ્યા હોય, તો 24 કલાકની પદ્ધતિમાં સમય કેટલો થશે? ________</span>
              <span className="text-xs text-slate-600">[ટ્રેકર 56]</span>
            </div>
          </div>
        </div>

        {/* Paper Footer */}
        <div className="pt-8 border-t border-slate-300 flex justify-between items-center text-xs text-slate-500">
          <span>ધોરણ 5 ગણિત બેઝલાઈન સર્વે પત્રક</span>
          <span>શિક્ષક સહી / ચકાસણી સહી: .......................................</span>
        </div>

      </div>
    </div>
  );
};
