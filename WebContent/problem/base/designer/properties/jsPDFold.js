
 /** @preserve 
 * jsPDF - PDF Document creation from JavaScript 
 * Version ${versionID} 
 *                           CommitID ${commitID} 
 * 
 * Copyright (c) 2010-2014 James Hall <james@parall.ax>, https://github.com/MrRio/jsPDF 
 *               2010 Aaron Spike, https://github.com/acspike 
 *               2012 Willow Systems Corporation, willow-systems.com 
 *               2012 Pablo Hess, https://github.com/pablohess 
  *               2012 Florian Jenett, https://github.com/fjenett 
  *               2013 Warren Weckesser, https://github.com/warrenweckesser 
  *               2013 Youssef Beddad, https://github.com/lifof 
  *               2013 Lee Driscoll, https://github.com/lsdriscoll 
  *               2013 Stefan Slonevskiy, https://github.com/stefslon 
  *               2013 Jeremy Morel, https://github.com/jmorel 
  *               2013 Christoph Hartmann, https://github.com/chris-rock 
  *               2014 Juan Pablo Gaviria, https://github.com/juanpgaviria 
  *               2014 James Makes, https://github.com/dollaruw 
  *               2014 Diego Casorran, https://github.com/diegocr 
  *               2014 Steven Spungin, https://github.com/Flamenco 
  *               2014 Kenneth Glassey, https://github.com/Gavvers 
  * 
  * Permission is hereby granted, free of charge, to any person obtaining 
  * a copy of this software and associated documentation files (the 
  * "Software"), to deal in the Software without restriction, including 
  * without limitation the rights to use, copy, modify, merge, publish, 
  * distribute, sublicense, and/or sell copies of the Software, and to 
  * permit persons to whom the Software is furnished to do so, subject to 
  * the following conditions: 
  * 
  * The above copyright notice and this permission notice shall be 
  * included in all copies or substantial portions of the Software. 
  * 
  * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, 
  * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF 
  * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND 
  * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE 
  * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION 
  * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION 
  * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. 
  * 
  * Contributor(s): 
  *    siefkenj, ahwolf, rickygu, Midnith, saintclair, eaparango, 
  *    kim3er, mfo, alnorth, Flamenco 
  */ 
 

 /** 
  * Creates new jsPDF document object instance. 
  * 
  * @class 
  * @param orientation One of "portrait" or "landscape" (or shortcuts "p" (Default), "l") 
  * @param unit        Measurement unit to be used when coordinates are specified. 
  *                    One of "pt" (points), "mm" (Default), "cm", "in" 
  * @param format      One of 'pageFormats' as shown below, default: a4 
  * @returns {jsPDF} 
  * @name jsPDF 
  */ 
 var jsPDF = (function (global) { 
     'use strict'; 
     var pdfVersion = '1.3', 
         pageFormats = { // Size in pt of various paper formats 
             'a0': [2383.94, 3370.39], 'a1': [1683.78, 2383.94], 
             'a2': [1190.55, 1683.78], 'a3': [841.89, 1190.55], 
             'a4': [595.28, 841.89], 'a5': [419.53, 595.28], 
             'a6': [297.64, 419.53], 'a7': [209.76, 297.64], 
             'a8': [147.40, 209.76], 'a9': [104.88, 147.40], 
             'a10': [73.70, 104.88], 'b0': [2834.65, 4008.19], 
             'b1': [2004.09, 2834.65], 'b2': [1417.32, 2004.09], 
             'b3': [1000.63, 1417.32], 'b4': [708.66, 1000.63], 
             'b5': [498.90, 708.66], 'b6': [354.33, 498.90], 
             'b7': [249.45, 354.33], 'b8': [175.75, 249.45], 
             'b9': [124.72, 175.75], 'b10': [87.87, 124.72], 
             'c0': [2599.37, 3676.54], 'c1': [1836.85, 2599.37], 
             'c2': [1298.27, 1836.85], 'c3': [918.43, 1298.27], 
             'c4': [649.13, 918.43], 'c5': [459.21, 649.13], 
             'c6': [323.15, 459.21], 'c7': [229.61, 323.15], 
             'c8': [161.57, 229.61], 'c9': [113.39, 161.57], 
             'c10': [79.37, 113.39], 'dl': [311.81, 623.62], 
             'letter': [612, 792], 
             'government-letter': [576, 756], 
             'legal': [612, 1008], 
             'junior-legal': [576, 360], 
             'ledger': [1224, 792], 
             'tabloid': [792, 1224], 
             'credit-card': [153, 243] 
         }; 
 

     /** 
      * jsPDF's Internal PubSub Implementation. 
      * See mrrio.github.io/jsPDF/doc/symbols/PubSub.html 
      * Backward compatible rewritten on 2014 by 
      * Diego Casorran, https://github.com/diegocr 
      * 
      * @class 
      * @name PubSub 
      */ 
     function PubSub(context) { 
         var topics = {}; 
 

       this.subscribe = function (topic, callback, once) { 
           if (typeof callback !== 'function') { 
               return false; 
           } 


           if (!topics.hasOwnProperty(topic)) { 
               topics[topic] = {}; 
           } 


           var id = Math.random().toString(35); 
           topics[topic][id] = [callback, !!once]; 


           return id; 
       }; 


       this.unsubscribe = function (token) { 
           for (var topic in topics) { 
               if (topics[topic][token]) { 
                   delete topics[topic][token]; 
                   return true; 
               } 
           } 
           return false; 
       }; 


       this.publish = function (topic) { 
           if (topics.hasOwnProperty(topic)) { 
               var args = Array.prototype.slice.call(arguments, 1), idr = []; 


               for (var id in topics[topic]) { 
                   var sub = topics[topic][id]; 
                   try { 
                       sub[0].apply(context, args); 
                   } catch (ex) { 
                       if (global.console) { 
                           console.error('jsPDF PubSub Error', ex.message, ex); 
                       } 
                   } 
                   if (sub[1]) idr.push(id); 
               } 
               if (idr.length) idr.forEach(this.unsubscribe); 
           } 
       }; 
   } 


   /** 
    * @constructor 
    * @private 
    */ 
   function jsPDF(orientation, unit, format, compressPdf) { 
       var options = {}; 


       if (typeof orientation === 'object') { 
           options = orientation; 


           orientation = options.orientation; 
           unit = options.unit || unit; 
           format = options.format || format; 
           compressPdf = options.compress || options.compressPdf || compressPdf; 
       } 


       // Default options 
       unit = unit || 'mm'; 
       format = format || 'a4'; 
       orientation = ('' + (orientation || 'P')).toLowerCase(); 


       var format_as_string = ('' + format).toLowerCase(), 
           compress = !!compressPdf && typeof Uint8Array === 'function', 
           textColor = options.textColor || '0 g', 
           drawColor = options.drawColor || '0 G', 
           activeFontSize = options.fontSize || 16, 
           lineHeightProportion = options.lineHeight || 1.15, 
           lineWidth = options.lineWidth || 0.200025, // 2mm 
           objectNumber = 2,  // 'n' Current object number 
           outToPages = !1,  // switches where out() prints. outToPages true = push to pages obj. outToPages false = doc builder content 
           offsets = [],  // List of offsets. Activated and reset by buildDocument(). Pupulated by various calls buildDocument makes. 
           fonts = {},  // collection of font objects, where key is fontKey - a dynamically created label for a given font. 
           fontmap = {},  // mapping structure fontName > fontStyle > font key - performance layer. See addFont() 
           activeFontKey,      // will be string representing the KEY of the font as combination of fontName + fontStyle 
           k,                  // Scale factor 
           tmp, 
           page = 0, 
           currentPage, 
           pages = [], 
           pagesContext = [], // same index as pages and pagedim 
           pagedim = [], 
           content = [], 
           additionalObjects = [], 
           lineCapID = 0, 
           lineJoinID = 0, 
           content_length = 0, 
           pageWidth, 
           pageHeight, 
           pageMode, 
           zoomMode, 
           layoutMode, 
           documentProperties = { 
               'title': '', 
               'subject': '', 
               'author': '', 
               'keywords': '', 
               'creator': '' 
           }, 
           API = {}, 
           events = new PubSub(API), 


       ///////////////////// 
       // Private functions 
       ///////////////////// 
           f2 = function (number) { 
               return number.toFixed(2); // Ie, %.2f 
           }, 
           f3 = function (number) { 
               return number.toFixed(3); // Ie, %.3f 
           }, 
           padd2 = function (number) { 
               return ('0' + parseInt(number)).slice(-2); 
           }, 
           out = function (string) { 
                 if (outToPages) { 
                     /* set by beginPage */ 
                     pages[currentPage].push(string); 
                 } else { 
                     // +1 for '\n' that will be used to join 'content' 
                     content_length += string.length + 1; 
                     content.push(string); 
                 } 
             }, 
             newObject = function () { 
                 // Begin a new object 
                 objectNumber++; 
                 offsets[objectNumber] = content_length; 
                 out(objectNumber + ' 0 obj'); 
                 return objectNumber; 
             }, 
         // Does not output the object until after the pages have been output. 
         // Returns an object containing the objectId and content. 
         // All pages have been added so the object ID can be estimated to start right after. 
         // This does not modify the current objectNumber;  It must be updated after the newObjects are output. 
             newAdditionalObject = function () { 
                 var objId = pages.length * 2 + 1; 
                 objId += additionalObjects.length; 
                 var obj = {objId: objId, content: ''}; 
                 additionalObjects.push(obj); 
                 return obj; 
             }, 
         // Does not output the object.  The caller must call newObjectDeferredBegin(oid) before outputing any data 
             newObjectDeferred = function () { 
                 objectNumber++; 
                 offsets[objectNumber] = function () { 
                     return content_length; 
                 }; 
                 return objectNumber; 
             }, 
             newObjectDeferredBegin = function (oid) { 
                 offsets[oid] = content_length; 
             }, 
             putStream = function (str) { 
                 out('stream'); 
                 out(str); 
                 out('endstream'); 
             }, 
             putPages = function () { 
                 var n, p, arr, i, deflater, adler32, adler32cs, wPt, hPt, pageObjectNumbers = []; 
 

                 adler32cs = global.adler32cs || jsPDF.adler32cs; 
                 if (compress && typeof adler32cs === 'undefined') { 
                     compress = false; 
                 } 
 

                 // outToPages = false as set in endDocument(). out() writes to content. 
 

                 for (n = 1; n <= page; n++) { 
                     pageObjectNumbers.push(newObject()); 
                     wPt = (pageWidth = pagedim[n].width) * k; 
                     hPt = (pageHeight = pagedim[n].height) * k; 
                     out('<</Type /Page'); 
                     out('/Parent 1 0 R'); 
                     out('/Resources 2 0 R'); 
                     out('/MediaBox [0 0 ' + f2(wPt) + ' ' + f2(hPt) + ']'); 
                     // Added for annotation plugin 
                     events.publish('putPage', {pageNumber: n, page: pages[n]}); 
                     out('/Contents ' + (objectNumber + 1) + ' 0 R'); 
                     out('>>'); 
                     out('endobj'); 
 

                     // Page content 
                     p = pages[n].join('\n'); 
                     newObject(); 
                     if (compress) { 
                         arr = []; 
                         i = p.length; 
                         while (i--) { 
                             arr[i] = p.charCodeAt(i); 
                         } 
                         adler32 = adler32cs.from(p); 
                         deflater = new Deflater(6); 
                         deflater.append(new Uint8Array(arr)); 
                         p = deflater.flush(); 
                         arr = new Uint8Array(p.length + 6); 
                         arr.set(new Uint8Array([120, 156])), 
                             arr.set(p, 2); 
                         arr.set(new Uint8Array([adler32 & 0xFF, (adler32 >> 8) & 0xFF, (adler32 >> 16) & 0xFF, (adler32 >> 24) & 0xFF]), p.length + 2); 
                         p = String.fromCharCode.apply(null, arr); 
                         out('<</Length ' + p.length + ' /Filter [/FlateDecode]>>'); 
                     } else { 
                         out('<</Length ' + p.length + '>>'); 
                     } 
                     putStream(p); 
                     out('endobj'); 
                 } 
                 offsets[1] = content_length; 
                 out('1 0 obj'); 
                 out('<</Type /Pages'); 
                 var kids = '/Kids ['; 
                 for (i = 0; i < page; i++) { 
                     kids += pageObjectNumbers[i] + ' 0 R '; 
                 } 
                 out(kids + ']'); 
                 out('/Count ' + page); 
                 out('>>'); 
                 out('endobj'); 
                 events.publish('postPutPages'); 
             }, 
             putFont = function (font) { 
                 font.objectNumber = newObject(); 
                 out('<</BaseFont/' + font.PostScriptName + '/Type/Font'); 
                 if (typeof font.encoding === 'string') { 
                     out('/Encoding/' + font.encoding); 
                 } 
                 out('/Subtype/Type1>>'); 
                 out('endobj'); 
             }, 
             putFonts = function () { 
                 for (var fontKey in fonts) { 
                     if (fonts.hasOwnProperty(fontKey)) { 
                         putFont(fonts[fontKey]); 
                     } 
                 } 
             }, 
             putXobjectDict = function () { 
                 // Loop through images, or other data objects 
                 events.publish('putXobjectDict'); 
             }, 
             putResourceDictionary = function () { 
                 out('/ProcSet [/PDF /Text /ImageB /ImageC /ImageI]'); 
                 out('/Font <<'); 
 

                 // Do this for each font, the '1' bit is the index of the font 
                 for (var fontKey in fonts) { 
                     if (fonts.hasOwnProperty(fontKey)) { 
                         out('/' + fontKey + ' ' + fonts[fontKey].objectNumber + ' 0 R'); 
                     } 
                 } 
                 out('>>'); 
                 out('/XObject <<'); 
                 putXobjectDict(); 
                 out('>>'); 
             }, 
             putResources = function () { 
                 putFonts(); 
                 events.publish('putResources'); 
                 // Resource dictionary 
                 offsets[2] = content_length; 
                 out('2 0 obj'); 
                 out('<<'); 
                 putResourceDictionary(); 
                 out('>>'); 
                 out('endobj'); 
                 events.publish('postPutResources'); 
             }, 
             putAdditionalObjects = function () { 
                 events.publish('putAdditionalObjects'); 
                 for (var i = 0; i < additionalObjects.length; i++) { 
                     var obj = additionalObjects[i]; 
                     offsets[obj.objId] = content_length; 
                     out(obj.objId + ' 0 obj'); 
                     out(obj.content); 
                     ; 
                     out('endobj'); 
                 } 
                 objectNumber += additionalObjects.length; 
                 events.publish('postPutAdditionalObjects'); 
             }, 
             addToFontDictionary = function (fontKey, fontName, fontStyle) { 
                 // this is mapping structure for quick font key lookup. 
                 // returns the KEY of the font (ex: "F1") for a given 
                 // pair of font name and type (ex: "Arial". "Italic") 
                 if (!fontmap.hasOwnProperty(fontName)) { 
                     fontmap[fontName] = {}; 
                 } 
                 fontmap[fontName][fontStyle] = fontKey; 
             }, 
             /** 
              * FontObject describes a particular font as member of an instnace of jsPDF 
              * 
              * It's a collection of properties like 'id' (to be used in PDF stream), 
              * 'fontName' (font's family name), 'fontStyle' (font's style variant label) 
              * 
              * @class 
              * @public 
              * @property id {String} PDF-document-instance-specific label assinged to the font. 
              * @property PostScriptName {String} PDF specification full name for the font 
              * @property encoding {Object} Encoding_name-to-Font_metrics_object mapping. 
              * @name FontObject 
              */ 
             addFont = function (PostScriptName, fontName, fontStyle, encoding) { 
                 var fontKey = 'F' + (Object.keys(fonts).length + 1).toString(10), 
                 // This is FontObject 
                     font = fonts[fontKey] = { 
                         'id': fontKey, 
                         'PostScriptName': PostScriptName, 
                         'fontName': fontName, 
                         'fontStyle': fontStyle, 
                         'encoding': encoding, 
                         'metadata': {} 
                     }; 
                 addToFontDictionary(fontKey, fontName, fontStyle); 
                 events.publish('addFont', font); 
 

                 return fontKey; 
             }, 
             addFonts = function () { 
 

                 var HELVETICA = "helvetica", 
                     TIMES = "times", 
                     COURIER = "courier", 
                     NORMAL = "normal", 
                     BOLD = "bold", 
                     ITALIC = "italic", 
                     BOLD_ITALIC = "bolditalic", 
                     encoding = 'StandardEncoding', 
                     ZAPF = "zapfdingbats", 
                     standardFonts = [ 
                         ['Helvetica', HELVETICA, NORMAL], 
                         ['Helvetica-Bold', HELVETICA, BOLD], 
                         ['Helvetica-Oblique', HELVETICA, ITALIC], 
                         ['Helvetica-BoldOblique', HELVETICA, BOLD_ITALIC], 
                         ['Courier', COURIER, NORMAL], 
                         ['Courier-Bold', COURIER, BOLD], 
                         ['Courier-Oblique', COURIER, ITALIC], 
                         ['Courier-BoldOblique', COURIER, BOLD_ITALIC], 
                         ['Times-Roman', TIMES, NORMAL], 
                         ['Times-Bold', TIMES, BOLD], 
                         ['Times-Italic', TIMES, ITALIC], 
                         ['Times-BoldItalic', TIMES, BOLD_ITALIC], 
                         ['ZapfDingbats',ZAPF ] 
                     ]; 


                for (var i = 0, l = standardFonts.length; i < l; i++) { 
                    var fontKey = addFont( 
                        standardFonts[i][0], 
                        standardFonts[i][1], 
                        standardFonts[i][2], 
                        encoding); 


                    // adding aliases for standard fonts, this time matching the capitalization 
                    var parts = standardFonts[i][0].split('-'); 
                    addToFontDictionary(fontKey, parts[0], parts[1] || ''); 
                } 
                events.publish('addFonts', {fonts: fonts, dictionary: fontmap}); 
            }, 
            SAFE = function __safeCall(fn) { 
                fn.foo = function __safeCallWrapper() { 
                    try { 
                        return fn.apply(this, arguments); 
                    } catch (e) { 
                        var stack = e.stack || ''; 
                        if (~stack.indexOf(' at ')) stack = stack.split(" at ")[1]; 
                        var m = "Error in function " + stack.split("\n")[0].split('<')[0] + ": " + e.message; 
                        if (global.console) { 
                            global.console.error(m, e); 
                            if (global.alert) alert(m); 
                        } else { 
                            throw new Error(m); 
                        } 
                    } 
                }; 
                fn.foo.bar = fn; 
                return fn.foo; 
            }, 
            to8bitStream = function (text, flags) { 
                /** 
                 * PDF 1.3 spec: 
                 * "For text strings encoded in Unicode, the first two bytes must be 254 followed by 
                 * 255, representing the Unicode byte order marker, U+FEFF. (This sequence conflicts 
                 * with the PDFDocEncoding character sequence thorn ydieresis, which is unlikely 
                 * to be a meaningful beginning of a word or phrase.) The remainder of the 
                 * string consists of Unicode character codes, according to the UTF-16 encoding 
                 * specified in the Unicode standard, version 2.0. Commonly used Unicode values 
                 * are represented as 2 bytes per character, with the high-order byte appearing first 
                 * in the string." 
                 * 
                 * In other words, if there are chars in a string with char code above 255, we 
                 * recode the string to UCS2 BE - string doubles in length and BOM is prepended. 
                 * 
                 * HOWEVER! 
                 * Actual *content* (body) text (as opposed to strings used in document properties etc) 
                 * does NOT expect BOM. There, it is treated as a literal GID (Glyph ID) 
                 * 
                 * Because of Adobe's focus on "you subset your fonts!" you are not supposed to have 
                 * a font that maps directly Unicode (UCS2 / UTF16BE) code to font GID, but you could 
                 * fudge it with "Identity-H" encoding and custom CIDtoGID map that mimics Unicode 
                 * code page. There, however, all characters in the stream are treated as GIDs, 
                 * including BOM, which is the reason we need to skip BOM in content text (i.e. that 
                 * that is tied to a font). 
                 * 
                 * To signal this "special" PDFEscape / to8bitStream handling mode, 
                 * API.text() function sets (unless you overwrite it with manual values 
                 * given to API.text(.., flags) ) 
                 * flags.autoencode = true 
                 * flags.noBOM = true 
                 * 
                 * =================================================================================== 
                 * `flags` properties relied upon: 
                 *   .sourceEncoding = string with encoding label. 
                 *                     "Unicode" by default. = encoding of the incoming text. 
                 *                     pass some non-existing encoding name 
                 *                     (ex: 'Do not touch my strings! I know what I am doing.') 
                 *                     to make encoding code skip the encoding step. 
                 *   .outputEncoding = Either valid PDF encoding name 
                 *                     (must be supported by jsPDF font metrics, otherwise no encoding) 
                 *                     or a JS object, where key = sourceCharCode, value = outputCharCode 
                 *                     missing keys will be treated as: sourceCharCode === outputCharCode 
                 *   .noBOM 
                 *       See comment higher above for explanation for why this is important 
                 *   .autoencode 
                 *       See comment higher above for explanation for why this is important 
                 */ 


                var i, l, sourceEncoding, encodingBlock, outputEncoding, newtext, isUnicode, ch, bch; 


                flags = flags || {}; 
                sourceEncoding = flags.sourceEncoding || 'Unicode'; 
                outputEncoding = flags.outputEncoding; 


                // This 'encoding' section relies on font metrics format 
                // attached to font objects by, among others, 
                // "Willow Systems' standard_font_metrics plugin" 
                // see jspdf.plugin.standard_font_metrics.js for format 
                // of the font.metadata.encoding Object. 
                // It should be something like 
                //   .encoding = {'codePages':['WinANSI....'], 'WinANSI...':{code:code, ...}} 
                //   .widths = {0:width, code:width, ..., 'fof':divisor} 
                //   .kerning = {code:{previous_char_code:shift, ..., 'fof':-divisor},...} 
                if ((flags.autoencode || outputEncoding) && 
                    fonts[activeFontKey].metadata && 
                    fonts[activeFontKey].metadata[sourceEncoding] && 
                    fonts[activeFontKey].metadata[sourceEncoding].encoding) { 
                    encodingBlock = fonts[activeFontKey].metadata[sourceEncoding].encoding; 


                    // each font has default encoding. Some have it clearly defined. 
                    if (!outputEncoding && fonts[activeFontKey].encoding) { 
                        outputEncoding = fonts[activeFontKey].encoding; 
                    } 


                    // Hmmm, the above did not work? Let's try again, in different place. 
                    if (!outputEncoding && encodingBlock.codePages) { 
                        outputEncoding = encodingBlock.codePages[0]; // let's say, first one is the default 
                    } 


                    if (typeof outputEncoding === 'string') { 
                        outputEncoding = encodingBlock[outputEncoding]; 
                    } 
                    // we want output encoding to be a JS Object, where 
                    // key = sourceEncoding's character code and 
                    // value = outputEncoding's character code. 
                    if (outputEncoding) { 
                        isUnicode = false; 
                        newtext = []; 
                        for (i = 0, l = text.length; i < l; i++) { 
                            ch = outputEncoding[text.charCodeAt(i)]; 
                            if (ch) { 
                                newtext.push( 
                                    String.fromCharCode(ch)); 
                            } else { 
                                newtext.push( 
                                    text[i]); 
                            } 


                            // since we are looping over chars anyway, might as well 
                            // check for residual unicodeness 
                            if (newtext[i].charCodeAt(0) >> 8) { 
                                /* more than 255 */ 
                                isUnicode = true; 
                            } 
                        } 
                        text = newtext.join(''); 
                    } 
                } 


                i = text.length; 
                // isUnicode may be set to false above. Hence the triple-equal to undefined 
                while (isUnicode === undefined && i !== 0) { 
                    if (text.charCodeAt(i - 1) >> 8) { 
                        /* more than 255 */ 
                        isUnicode = true; 
                    } 
                    i--; 
                } 
                if (!isUnicode) { 
                    return text; 
                } 


                newtext = flags.noBOM ? [] : [254, 255]; 
                for (i = 0, l = text.length; i < l; i++) { 
                    ch = text.charCodeAt(i); 
                    bch = ch >> 8; // divide by 256 
                    if (bch >> 8) { 
                        /* something left after dividing by 256 second time */ 
                        throw new Error("Character at position " + i + " of string '" 
                            + text + "' exceeds 16bits. Cannot be encoded into UCS-2 BE"); 
                    } 
                    newtext.push(bch); 
                    newtext.push(ch - (bch << 8)); 
                } 
                return String.fromCharCode.apply(undefined, newtext); 
            }, 
            pdfEscape = function (text, flags) { 
                /** 
                 * Replace '/', '(', and ')' with pdf-safe versions 
                 * 
                 * Doing to8bitStream does NOT make this PDF display unicode text. For that 
                 * we also need to reference a unicode font and embed it - royal pain in the rear. 
                 * 
                 * There is still a benefit to to8bitStream - PDF simply cannot handle 16bit chars, 
                 * which JavaScript Strings are happy to provide. So, while we still cannot display 
                 * 2-byte characters property, at least CONDITIONALLY converting (entire string containing) 
                 * 16bit chars to (USC-2-BE) 2-bytes per char + BOM streams we ensure that entire PDF 
                 * is still parseable. 
                 * This will allow immediate support for unicode in document properties strings. 
                 */ 
                return to8bitStream(text, flags).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); 
            }, 
            putInfo = function () { 
                out('/Producer (jsPDF ' + jsPDF.version + ')'); 
                for (var key in documentProperties) { 
                    if (documentProperties.hasOwnProperty(key) && documentProperties[key]) { 
                        out('/' + key.substr(0, 1).toUpperCase() + key.substr(1) 
                            + ' (' + pdfEscape(documentProperties[key]) + ')'); 
                    } 
                } 
                var created = new Date(), 
                    tzoffset = created.getTimezoneOffset(), 
                    tzsign = tzoffset < 0 ? '+' : '-', 
                    tzhour = Math.floor(Math.abs(tzoffset / 60)), 
                    tzmin = Math.abs(tzoffset % 60), 
                    tzstr = [tzsign, padd2(tzhour), "'", padd2(tzmin), "'"].join(''); 
                out(['/CreationDate (D:', 
                    created.getFullYear(), 
                    padd2(created.getMonth() + 1), 
                    padd2(created.getDate()), 
                    padd2(created.getHours()), 
                    padd2(created.getMinutes()), 
                    padd2(created.getSeconds()), tzstr, ')'].join('')); 
            }, 
            putCatalog = function () { 
                out('/Type /Catalog'); 
                out('/Pages 1 0 R'); 
                // PDF13ref Section 7.2.1 
                if (!zoomMode) zoomMode = 'fullwidth'; 
                switch (zoomMode) { 
                    case 'fullwidth'  : 
                        out('/OpenAction [3 0 R /FitH null]'); 
                        break; 
                    case 'fullheight' : 
                        out('/OpenAction [3 0 R /FitV null]'); 
                        break; 
                    case 'fullpage'   : 
                        out('/OpenAction [3 0 R /Fit]'); 
                        break; 
                    case 'original'   : 
                        out('/OpenAction [3 0 R /XYZ null null 1]'); 
                        break; 
                    default: 
                        var pcn = '' + zoomMode; 
                        if (pcn.substr(pcn.length - 1) === '%') 
                            zoomMode = parseInt(zoomMode) / 100; 
                        if (typeof zoomMode === 'number') { 
                            out('/OpenAction [3 0 R /XYZ null null ' + f2(zoomMode) + ']'); 
                        } 
                } 
                if (!layoutMode) layoutMode = 'continuous'; 
                switch (layoutMode) { 
                    case 'continuous' : 
                        out('/PageLayout /OneColumn'); 
                        break; 
                    case 'single'     : 
                        out('/PageLayout /SinglePage'); 
                        break; 
                    case 'two': 
                    case 'twoleft'    : 
                        out('/PageLayout /TwoColumnLeft'); 
                        break; 
                    case 'tworight'   : 
                        out('/PageLayout /TwoColumnRight'); 
                        break; 
                } 
                if (pageMode) { 
                    /** 
                     * A name object specifying how the document should be displayed when opened: 
                     * UseNone      : Neither document outline nor thumbnail images visible -- DEFAULT 
                     * UseOutlines  : Document outline visible 
                     * UseThumbs    : Thumbnail images visible 
                     * FullScreen   : Full-screen mode, with no menu bar, window controls, or any other window visible 
                     */ 
                    out('/PageMode /' + pageMode); 
                } 
                events.publish('putCatalog'); 
            }, 
            putTrailer = function () { 
                out('/Size ' + (objectNumber + 1)); 
                out('/Root ' + objectNumber + ' 0 R'); 
                out('/Info ' + (objectNumber - 1) + ' 0 R'); 
            }, 
            beginPage = function (width, height) { 
                // Dimensions are stored as user units and converted to points on output 
                var orientation = typeof height === 'string' && height.toLowerCase(); 
                if (typeof width === 'string') { 
                    var format = width.toLowerCase(); 
                    if (pageFormats.hasOwnProperty(format)) { 
                        width = pageFormats[format][0] / k; 
                        height = pageFormats[format][1] / k; 
                    } 
                } 
                if (Array.isArray(width)) { 
                    height = width[1]; 
                    width = width[0]; 
                } 
                if (orientation) { 
                    switch (orientation.substr(0, 1)) { 
                        case 'l': 
                            if (height > width) orientation = 's'; 
                            break; 
                        case 'p': 
                            if (width > height) orientation = 's'; 
                            break; 
                    } 
                    if (orientation === 's') { 
                        tmp = width; 
                        width = height; 
                        height = tmp; 
                    } 
                } 
                outToPages = true; 
                pages[++page] = []; 
                pagedim[page] = { 
                    width: Number(width) || pageWidth, 
                    height: Number(height) || pageHeight 
                }; 
                pagesContext[page] = {}; 
                _setPage(page); 
            }, 
            _addPage = function () { 
                beginPage.apply(this, arguments); 
                // Set line width 
                out(f2(lineWidth * k) + ' w'); 
                // Set draw color 
                out(drawColor); 
                // resurrecting non-default line caps, joins 
                if (lineCapID !== 0) { 
                    out(lineCapID + ' J'); 
                } 
                if (lineJoinID !== 0) { 
                    out(lineJoinID + ' j'); 
                } 
                events.publish('addPage', {pageNumber: page}); 
            }, 
            _deletePage = function (n) { 
                if (n > 0 && n <= page) { 
                    pages.splice(n, 1); 
                    pagedim.splice(n, 1); 
                    page--; 
                    if (currentPage > page) { 
                        currentPage = page; 
                    } 
                    this.setPage(currentPage); 
                } 
            }, 
            _setPage = function (n) { 
                if (n > 0 && n <= page) { 
                    currentPage = n; 
                    pageWidth = pagedim[n].width; 
                    pageHeight = pagedim[n].height; 
                } 
            }, 
            /** 
             * Returns a document-specific font key - a label assigned to a 
             * font name + font type combination at the time the font was added 
             * to the font inventory. 
             * 
             * Font key is used as label for the desired font for a block of text 
             * to be added to the PDF document stream. 
             * @private 
             * @function 
             * @param fontName {String} can be undefined on "falthy" to indicate "use current" 
             * @param fontStyle {String} can be undefined on "falthy" to indicate "use current" 
             * @returns {String} Font key. 
             */ 
            getFont = function (fontName, fontStyle) { 
                var key; 


                fontName = fontName !== undefined ? fontName : fonts[activeFontKey].fontName; 
                fontStyle = fontStyle !== undefined ? fontStyle : fonts[activeFontKey].fontStyle; 


			if (fontName !== undefined){ 
				fontName = fontName.toLowerCase(); 
			} 
			switch(fontName){ 
			case 'sans-serif': 
			case 'verdana': 
			case 'arial': 
			case 'helvetica': 
				fontName = 'helvetica'; 
				break; 
			case 'fixed': 
			case 'monospace': 
			case 'terminal': 
			case 'courier': 
				fontName = 'courier'; 
				break; 
			case 'serif': 
			case 'cursive': 
			case 'fantasy': 
				default: 
				fontName = 'times'; 
				break; 
			} 


                try { 
                    // get a string like 'F3' - the KEY corresponding tot he font + type combination. 
                    key = fontmap[fontName][fontStyle]; 
                } catch (e) { 
                } 


                if (!key) { 
                    //throw new Error("Unable to look up font label for font '" + fontName + "', '" 
                    //+ fontStyle + "'. Refer to getFontList() for available fonts."); 
                    key = fontmap['times'][fontStyle]; 
                    if (key == null) { 
                        key = fontmap['times']['normal']; 
                    } 
                } 
                return key; 
            }, 
            buildDocument = function () { 
                outToPages = false; // switches out() to content 


                objectNumber = 2; 
                content = []; 
                offsets = []; 
                additionalObjects = []; 
                // Added for AcroForm 
                events.publish('buildDocument'); 


                // putHeader() 
                out('%PDF-' + pdfVersion); 


                putPages(); 


                // Must happen after putPages 
                // Modifies current object Id 
                putAdditionalObjects(); 


                putResources(); 


                // Info 
                newObject(); 
                out('<<'); 
                putInfo(); 
                out('>>'); 
                out('endobj'); 


                // Catalog 
                newObject(); 
                out('<<'); 
                putCatalog(); 
                out('>>'); 
                out('endobj'); 


                // Cross-ref 
                var o = content_length, i, p = "0000000000"; 
                out('xref'); 
                out('0 ' + (objectNumber + 1)); 
                out(p + ' 65535 f '); 
                for (i = 1; i <= objectNumber; i++) { 
                    var offset = offsets[i]; 
                    if (typeof offset === 'function') { 
                        out((p + offsets[i]()).slice(-10) + ' 00000 n '); 
                    } else { 
                        out((p + offsets[i]).slice(-10) + ' 00000 n '); 
                    } 
                } 
                // Trailer 
                out('trailer'); 
                out('<<'); 
                putTrailer(); 
                out('>>'); 
                out('startxref'); 
                out(o); 
                out('%%EOF'); 


                outToPages = true; 


                return content.join('\n'); 
            }, 
            getStyle = function (style) { 
                // see path-painting operators in PDF spec 
                var op = 'S'; // stroke 
                if (style === 'F') { 
                    op = 'f'; // fill 
                } else if (style === 'FD' || style === 'DF') { 
                    op = 'B'; // both 
                } else if (style === 'f' || style === 'f*' || style === 'B' || style === 'B*') { 
                    /* 
                     Allow direct use of these PDF path-painting operators: 
                     - f	fill using nonzero winding number rule 
                     - f*	fill using even-odd rule 
                     - B	fill then stroke with fill using non-zero winding number rule 
                     - B*	fill then stroke with fill using even-odd rule 
                     */ 
                    op = style; 
                } 
                return op; 
            }, 
            getArrayBuffer = function () { 
                var data = buildDocument(), len = data.length, 
                    ab = new ArrayBuffer(len), u8 = new Uint8Array(ab); 


                while (len--) u8[len] = data.charCodeAt(len); 
                return ab; 
            }, 
            getBlob = function () { 
                return new Blob([getArrayBuffer()], {type: "application/pdf"}); 
             }, 
             /** 
              * Generates the PDF document. 
              * 
              * If `type` argument is undefined, output is raw body of resulting PDF returned as a string. 
              * 
              * @param {String} type A string identifying one of the possible output types. 
              * @param {Object} options An object providing some additional signalling to PDF generator. 
              * @function 
              * @returns {jsPDF} 
              * @methodOf jsPDF# 
              * @name output 
              */ 
             output = SAFE(function (type, options) { 
                 var datauri = ('' + type).substr(0, 6) === 'dataur' 
                     ? 'data:application/pdf;base64,' + btoa(buildDocument()) : 0; 
 

                 switch (type) { 
                     case undefined: 
                         return buildDocument(); 
                     case 'save': 
                         if (navigator.getUserMedia) { 
                             if (global.URL === undefined 
                                 || global.URL.createObjectURL === undefined) { 
                                 return API.output('dataurlnewwindow'); 
                             } 
                         } 
                         saveAs(getBlob(), options); 
                         if (typeof saveAs.unload === 'function') { 
                             if (global.setTimeout) { 
                                 setTimeout(saveAs.unload, 911); 
                             } 
                         } 
                         break; 
                     case 'arraybuffer': 
                         return getArrayBuffer(); 
                     case 'blob': 
                         return getBlob(); 
                     case 'bloburi': 
                     case 'bloburl': 
                         // User is responsible of calling revokeObjectURL 
                         return global.URL && global.URL.createObjectURL(getBlob()) || void 0; 
                     case 'datauristring': 
                     case 'dataurlstring': 
                         return datauri; 
                     case 'dataurlnewwindow': 
                         var nW = global.open(datauri); 
                         if (nW || typeof safari === "undefined") return nW; 
                     /* pass through */ 
                     case 'datauri': 
                     case 'dataurl': 
                         return global.document.location.href = datauri; 
                     default: 
                         throw new Error('Output type "' + type + '" is not supported.'); 
                 } 
                 // @TODO: Add different output options 
             }); 
 

         switch (unit) { 
             case 'pt': 
                 k = 1; 
                 break; 
             case 'mm': 
                 k = 72 / 25.4000508; 
                 break; 
             case 'cm': 
              k = 72 / 2.54000508; 
              break; 
          case 'in': 
              k = 72; 
              break; 
          case 'px': 
              k = 96 / 72; 
              break; 
          case 'pc': 
              k = 12; 
              break; 
          case 'em': 
              k = 12; 
              break; 
          case 'ex': 
              k = 6; 
              break; 
          default: 
              throw ('Invalid unit: ' + unit); 
      } 


      //--------------------------------------- 
      // Public API 


      /** 
       * Object exposing internal API to plugins 
       * @public 
       */ 
      API.internal = { 
          'pdfEscape': pdfEscape, 
          'getStyle': getStyle, 
          /** 
           * Returns {FontObject} describing a particular font. 
           * @public 
           * @function 
           * @param fontName {String} (Optional) Font's family name 
           * @param fontStyle {String} (Optional) Font's style variation name (Example:"Italic") 
           * @returns {FontObject} 
           */ 
          'getFont': function () { 
              return fonts[getFont.apply(API, arguments)]; 
          }, 
          'getFontSize': function () { 
              return activeFontSize; 
          }, 
          'getLineHeight': function () { 
              return activeFontSize * lineHeightProportion; 
          }, 
          'write': function (string1 /*, string2, string3, etc */) { 
              out(arguments.length === 1 ? string1 : Array.prototype.join.call(arguments, ' ')); 
          }, 
          'getCoordinateString': function (value) { 
              return f2(value * k); 
          }, 
          'getVerticalCoordinateString': function (value) { 
              return f2((pageHeight - value) * k); 
          }, 
          'collections': {}, 
          'newObject': newObject, 
          'newAdditionalObject': newAdditionalObject, 
          'newObjectDeferred': newObjectDeferred, 
          'newObjectDeferredBegin': newObjectDeferredBegin, 
          'putStream': putStream, 
          'events': events, 
          // ratio that you use in multiplication of a given "size" number to arrive to 'point' 
          // units of measurement. 
          // scaleFactor is set at initialization of the document and calculated against the stated 
          // default measurement units for the document. 
          // If default is "mm", k is the number that will turn number in 'mm' into 'points' number. 
          // through multiplication. 
          'scaleFactor': k, 
          'pageSize': { 
              get width() { 
                  return pageWidth 
              }, 
              get height() { 
                  return pageHeight 
              } 
          }, 
          'output': function (type, options) { 
              return output(type, options); 
          }, 
          'getNumberOfPages': function () { 
              return pages.length - 1; 
          }, 
          'pages': pages, 
          'out': out, 
          'f2': f2, 
          'getPageInfo': function (pageNumberOneBased) { 
              var objId = (pageNumberOneBased - 1) * 2 + 3; 
              return {objId: objId, pageNumber: pageNumberOneBased, pageContext: pagesContext[pageNumberOneBased]}; 
          }, 
          'getCurrentPageInfo': function () { 
              var objId = (currentPage - 1) * 2 + 3; 
              return {objId: objId, pageNumber: currentPage, pageContext: pagesContext[currentPage]}; 
          }, 
          'getPDFVersion': function () { 
              return pdfVersion; 
          } 
      }; 


      /** 
       * Adds (and transfers the focus to) new page to the PDF document. 
       * @function 
       * @returns {jsPDF} 
       * 
       * @methodOf jsPDF# 
       * @name addPage 
       */ 
      API.addPage = function () { 
          _addPage.apply(this, arguments); 
          return this; 
      }; 
      API.setPage = function () { 
          _setPage.apply(this, arguments); 
          return this; 
      }; 
      API.insertPage = function (beforePage) { 
          this.addPage(); 
          this.movePage(currentPage, beforePage); 
          return this; 
      }; 
      API.movePage = function (targetPage, beforePage) { 
          if (targetPage > beforePage) { 
              var tmpPages = pages[targetPage]; 
              var tmpPagedim = pagedim[targetPage]; 
              var tmpPagesContext = pagesContext[targetPage]; 
              for (var i = targetPage; i > beforePage; i--) { 
                  pages[i] = pages[i - 1]; 
                  pagedim[i] = pagedim[i - 1]; 
                  pagesContext[i] = pagesContext[i - 1]; 
              } 
              pages[beforePage] = tmpPages; 
              pagedim[beforePage] = tmpPagedim; 
              pagesContext[beforePage] = tmpPagesContext; 
              this.setPage(beforePage); 
          } else if (targetPage < beforePage) { 
              var tmpPages = pages[targetPage]; 
              var tmpPagedim = pagedim[targetPage]; 
              var tmpPagesContext = pagesContext[targetPage]; 
              for (var i = targetPage; i < beforePage; i++) { 
                  pages[i] = pages[i + 1]; 
                  pagedim[i] = pagedim[i + 1]; 
                  pagesContext[i] = pagesContext[i + 1]; 
              } 
              pages[beforePage] = tmpPages; 
              pagedim[beforePage] = tmpPagedim; 
              pagesContext[beforePage] = tmpPagesContext; 
              this.setPage(beforePage); 
          } 
          return this; 
      }; 


      API.deletePage = function () { 
          _deletePage.apply(this, arguments); 
          return this; 
      }; 
      API.setDisplayMode = function (zoom, layout, pmode) { 
          zoomMode = zoom; 
             layoutMode = layout; 
             pageMode = pmode; 
             return this; 
         }, 
 

         /** 
          * Adds text to page. Supports adding multiline text when 'text' argument is an Array of Strings. 
          * 
          * @function 
          * @param {String|Array} text String or array of strings to be added to the page. Each line is shifted one line down per font, spacing settings declared before this call. 
          * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
          * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
          * @param {Object} flags Collection of settings signalling how the text must be encoded. Defaults are sane. If you think you want to pass some flags, you likely can read the source. 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name text 
          */ 
             API.text = function (text, x, y, flags, angle, align) { 
                 /** 
                  * Inserts something like this into PDF 
                  *   BT 
                  *    /F1 16 Tf  % Font name + size 
                  *    16 TL % How many units down for next line in multiline text 
                  *    0 g % color 
                  *    28.35 813.54 Td % position 
                  *    (line one) Tj 
                  *    T* (line two) Tj 
                  *    T* (line three) Tj 
                  *   ET 
                  */ 
                 function ESC(s) { 
                     s = s.split("\t").join(Array(options.TabLen || 9).join(" ")); 
                     return pdfEscape(s, flags); 
                 } 
 

                 // Pre-August-2012 the order of arguments was function(x, y, text, flags) 
                 // in effort to make all calls have similar signature like 
                 //   function(data, coordinates... , miscellaneous) 
                 // this method had its args flipped. 
                 // code below allows backward compatibility with old arg order. 
                 if (typeof text === 'number') { 
                     tmp = y; 
                     y = x; 
                     x = text; 
                     text = tmp; 
                 } 
 

                 // If there are any newlines in text, we assume 
                 // the user wanted to print multiple lines, so break the 
                 // text up into an array.  If the text is already an array, 
                 // we assume the user knows what they are doing. 
                 // Convert text into an array anyway to simplify 
                 // later code. 
                 if (typeof text === 'string') { 
                     if (text.match(/[\n\r]/)) { 
                         text = text.split(/\r\n|\r|\n/g); 
                     } else { 
                         text = [text]; 
                     } 
                 } 
                 if (typeof angle === 'string') { 
                     align = angle; 
                     angle = null; 
                 } 
                 if (typeof flags === 'string') { 
                     align = flags; 
                     flags = null; 
                 } 
                 if (typeof flags === 'number') { 
                     angle = flags; 
                     flags = null; 
                 } 
                 var xtra = '', mode = 'Td', todo; 
                 if (angle) { 
                     angle *= (Math.PI / 180); 
                     var c = Math.cos(angle), 
                         s = Math.sin(angle); 
                     xtra = [f2(c), f2(s), f2(s * -1), f2(c), ''].join(" "); 
                     mode = 'Tm'; 
                 } 
                 flags = flags || {}; 
                 if (!('noBOM' in flags)) 
                     flags.noBOM = true; 
                 if (!('autoencode' in flags)) 
                     flags.autoencode = true; 
 

                 var strokeOption = ''; 
                 var pageContext = this.internal.getCurrentPageInfo().pageContext; 
                 if (true === flags.stroke) { 
                     if (pageContext.lastTextWasStroke !== true) { 
                         strokeOption = '1 Tr\n'; 
                         pageContext.lastTextWasStroke = true; 
                     } 
                 } 
                 else { 
                     if (pageContext.lastTextWasStroke) { 
                         strokeOption = '0 Tr\n'; 
                     } 
                     pageContext.lastTextWasStroke = false; 
                 } 
 

                 if (typeof this._runningPageHeight === 'undefined') { 
                     this._runningPageHeight = 0; 
                 } 
 

                 if (typeof text === 'string') { 
                     text = ESC(text); 
 			          } else if (Object.prototype.toString.call(text) === '[object Array]') { 
                     // we don't want to destroy  original text array, so cloning it 
                     var sa = text.concat(), da = [], len = sa.length; 
                     // we do array.join('text that must not be PDFescaped") 
                     // thus, pdfEscape each component separately 
                     while (len--) { 
                         da.push(ESC(sa.shift())); 
                     } 
                     var linesLeft = Math.ceil((pageHeight - y - this._runningPageHeight) * k / (activeFontSize * lineHeightProportion)); 
                     if (0 <= linesLeft && linesLeft < da.length + 1) { 
                         //todo = da.splice(linesLeft-1); 
                     } 
 

                     if (align) { 
                         var left, 
                             prevX, 
                             maxLineLength, 
                             leading = activeFontSize * lineHeightProportion, 
                             lineWidths = text.map(function (v) { 
                                 return this.getStringUnitWidth(v) * activeFontSize / k; 
                             }, this); 
                         maxLineLength = Math.max.apply(Math, lineWidths); 
                         // The first line uses the "main" Td setting, 
                         // and the subsequent lines are offset by the 
                         // previous line's x coordinate. 
                         if (align === "center") { 
                             // The passed in x coordinate defines 
                             // the center point. 
                             left = x - maxLineLength / 2; 
                             x -= lineWidths[0] / 2; 
                         } else if (align === "right") { 
                             // The passed in x coordinate defines the 
                             // rightmost point of the text. 
                             left = x - maxLineLength; 
                             x -= lineWidths[0]; 
                         } else { 
                             throw new Error('Unrecognized alignment option, use "center" or "right".'); 
                         } 
                         prevX = x; 
                         text = da[0] + ") Tj\n"; 
                         for (var i = 1, len = da.length; i < len; i++) { 
                             var delta = maxLineLength - lineWidths[i]; 
                             if (align === "center") delta /= 2; 
                             // T* = x-offset leading Td ( text ) 
                             text += ( ( left - prevX ) + delta ) + " -" + leading + " Td (" + da[i]; 
                             prevX = left + delta; 
                             if (i < len - 1) { 
                                 text += ") Tj\n"; 
                             } 
                         } 
                     } else { 
                         text = da.join(") Tj\nT* ("); 
                     } 
                 } else { 
                     throw new Error('Type of text must be string or Array. "' + text + '" is not recognized.'); 
                 } 
                 // Using "'" ("go next line and render text" mark) would save space but would complicate our rendering code, templates 
 

                 // BT .. ET does NOT have default settings for Tf. You must state that explicitely every time for BT .. ET 
                 // if you want text transformation matrix (+ multiline) to work reliably (which reads sizes of things from font declarations) 
                 // Thus, there is NO useful, *reliable* concept of "default" font for a page. 
                 // The fact that "default" (reuse font used before) font worked before in basic cases is an accident 
                 // - readers dealing smartly with brokenness of jsPDF's markup. 
 

                 var curY; 
 

                 if (todo) { 
                     //this.addPage(); 
                     //this._runningPageHeight += y -  (activeFontSize * 1.7 / k); 
                     //curY = f2(pageHeight - activeFontSize * 1.7 /k); 
                 } else { 
                     curY = f2((pageHeight - y) * k); 
                 } 
                 //curY = f2((pageHeight - (y - this._runningPageHeight)) * k); 
 

 //			if (curY < 0){ 
 //				console.log('auto page break'); 
 //				this.addPage(); 
 //				this._runningPageHeight = y -  (activeFontSize * 1.7 / k); 
 //				curY = f2(pageHeight - activeFontSize * 1.7 /k); 
 //			} 
 

                 out( 
                     'BT\n/' + 
                     activeFontKey + ' ' + activeFontSize + ' Tf\n' +     // font face, style, size 
                     (activeFontSize * lineHeightProportion) + ' TL\n' +  // line spacing 
                     strokeOption +// stroke option 
                     textColor + 
                     '\n' + xtra + f2(x * k) + ' ' + curY + ' ' + mode + '\n(' + 
                     text + 
                     ') Tj\nET'); 
 

                 if (todo) { 
                     //this.text( todo, x, activeFontSize * 1.7 / k); 
                     //this.text( todo, x, this._runningPageHeight + (activeFontSize * 1.7 / k)); 
                     this.text(todo, x, y);// + (activeFontSize * 1.7 / k)); 
                 } 
 

                 return this; 
             }; 
 

         API.lstext = function (text, x, y, spacing) { 
             for (var i = 0, len = text.length; i < len; i++, x += spacing) this.text(text[i], x, y); 
         }; 
 

         API.line = function (x1, y1, x2, y2) { 
             return this.lines([[x2 - x1, y2 - y1]], x1, y1); 
         }; 
 

         API.clip = function () { 
             // By patrick-roberts, github.com/MrRio/jsPDF/issues/328 
             // Call .clip() after calling .rect() with a style argument of null 
             out('W') // clip 
             out('S') // stroke path; necessary for clip to work 
         }; 
 

         /** 
          * Adds series of curves (straight lines or cubic bezier curves) to canvas, starting at `x`, `y` coordinates. 
          * All data points in `lines` are relative to last line origin. 
          * `x`, `y` become x1,y1 for first line / curve in the set. 
          * For lines you only need to specify [x2, y2] - (ending point) vector against x1, y1 starting point. 
          * For bezier curves you need to specify [x2,y2,x3,y3,x4,y4] - vectors to control points 1, 2, ending point. All vectors are against the start of the curve - x1,y1. 
          * 
          * @example .lines([[2,2],[-2,2],[1,1,2,2,3,3],[2,1]], 212,110, 10) // line, line, bezier curve, line 
          * @param {Array} lines Array of *vector* shifts as pairs (lines) or sextets (cubic bezier curves). 
          * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
          * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
          * @param {Number} scale (Defaults to [1.0,1.0]) x,y Scaling factor for all vectors. Elements can be any floating number Sub-one makes drawing smaller. Over-one grows the drawing. Negative flips the direction. 
          * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
          * @param {Boolean} closed If true, the path is closed with a straight line from the end of the last curve to the starting point. 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name lines 
          */ 
         API.lines = function (lines, x, y, scale, style, closed) { 
             var scalex, scaley, i, l, leg, x2, y2, x3, y3, x4, y4; 
 

             // Pre-August-2012 the order of arguments was function(x, y, lines, scale, style) 
             // in effort to make all calls have similar signature like 
             //   function(content, coordinateX, coordinateY , miscellaneous) 
             // this method had its args flipped. 
             // code below allows backward compatibility with old arg order. 
             if (typeof lines === 'number') { 
                 tmp = y; 
                 y = x; 
                 x = lines; 
                 lines = tmp; 
             } 
 

             scale = scale || [1, 1]; 
 

             // starting point 
             out(f3(x * k) + ' ' + f3((pageHeight - y) * k) + ' m '); 
 

             scalex = scale[0]; 
             scaley = scale[1]; 
             l = lines.length; 
             //, x2, y2 // bezier only. In page default measurement "units", *after* scaling 
             //, x3, y3 // bezier only. In page default measurement "units", *after* scaling 
             // ending point for all, lines and bezier. . In page default measurement "units", *after* scaling 
             x4 = x; // last / ending point = starting point for first item. 
             y4 = y; // last / ending point = starting point for first item. 
 

             for (i = 0; i < l; i++) { 
                 leg = lines[i]; 
                 if (leg.length === 2) { 
                     // simple line 
                     x4 = leg[0] * scalex + x4; // here last x4 was prior ending point 
                     y4 = leg[1] * scaley + y4; // here last y4 was prior ending point 
                     out(f3(x4 * k) + ' ' + f3((pageHeight - y4) * k) + ' l'); 
                 } else { 
                     // bezier curve 
                     x2 = leg[0] * scalex + x4; // here last x4 is prior ending point 
                     y2 = leg[1] * scaley + y4; // here last y4 is prior ending point 
                     x3 = leg[2] * scalex + x4; // here last x4 is prior ending point 
                     y3 = leg[3] * scaley + y4; // here last y4 is prior ending point 
                     x4 = leg[4] * scalex + x4; // here last x4 was prior ending point 
                     y4 = leg[5] * scaley + y4; // here last y4 was prior ending point 
                    out( 
                        f3(x2 * k) + ' ' + 
                        f3((pageHeight - y2) * k) + ' ' + 
                        f3(x3 * k) + ' ' + 
                        f3((pageHeight - y3) * k) + ' ' + 
                        f3(x4 * k) + ' ' + 
                        f3((pageHeight - y4) * k) + ' c'); 
                } 
            } 


            if (closed) { 
                out(' h'); 
            } 


            // stroking / filling / both the path 
            if (style !== null) { 
                out(getStyle(style)); 
            } 
            return this; 
        }; 


        /** 
         * Adds a rectangle to PDF 
         * 
         * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} w Width (in units declared at inception of PDF document) 
         * @param {Number} h Height (in units declared at inception of PDF document) 
         * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name rect 
         */ 
        API.rect = function (x, y, w, h, style) { 
            var op = getStyle(style); 
            out([ 
                f2(x * k), 
                f2((pageHeight - y) * k), 
                f2(w * k), 
                f2(-h * k), 
                're' 
            ].join(' ')); 


            if (style !== null) { 
                out(getStyle(style)); 
            } 


            return this; 
        }; 


        /** 
         * Adds a triangle to PDF 
         * 
         * @param {Number} x1 Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y1 Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} x2 Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y2 Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} x3 Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y3 Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name triangle 
         */ 
        API.triangle = function (x1, y1, x2, y2, x3, y3, style) { 
            this.lines( 
                [ 
                    [x2 - x1, y2 - y1], // vector to point 2 
                    [x3 - x2, y3 - y2], // vector to point 3 
                    [x1 - x3, y1 - y3]// closing vector back to point 1 
                ], 
                x1, 
                y1, // start of path 
                [1, 1], 
                style, 
                true); 
            return this; 
        }; 


        /** 
         * Adds a rectangle with rounded corners to PDF 
         * 
         * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} w Width (in units declared at inception of PDF document) 
         * @param {Number} h Height (in units declared at inception of PDF document) 
         * @param {Number} rx Radius along x axis (in units declared at inception of PDF document) 
         * @param {Number} rx Radius along y axis (in units declared at inception of PDF document) 
         * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name roundedRect 
         */ 
        API.roundedRect = function (x, y, w, h, rx, ry, style) { 
            var MyArc = 4 / 3 * (Math.SQRT2 - 1); 
            this.lines( 
                [ 
                    [(w - 2 * rx), 0], 
                    [(rx * MyArc), 0, rx, ry - (ry * MyArc), rx, ry], 
                    [0, (h - 2 * ry)], 
                    [0, (ry * MyArc), -(rx * MyArc), ry, -rx, ry], 
                    [(-w + 2 * rx), 0], 
                    [-(rx * MyArc), 0, -rx, -(ry * MyArc), -rx, -ry], 
                    [0, (-h + 2 * ry)], 
                    [0, -(ry * MyArc), (rx * MyArc), -ry, rx, -ry] 
                ], 
                x + rx, 
                y, // start of path 
                [1, 1], 
                style); 
            return this; 
        }; 


        /** 
         * Adds an ellipse to PDF 
         * 
         * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} rx Radius along x axis (in units declared at inception of PDF document) 
         * @param {Number} rx Radius along y axis (in units declared at inception of PDF document) 
         * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name ellipse 
         */ 
        API.ellipse = function (x, y, rx, ry, style) { 
            var lx = 4 / 3 * (Math.SQRT2 - 1) * rx, 
                ly = 4 / 3 * (Math.SQRT2 - 1) * ry; 


            out([ 
                f2((x + rx) * k), 
                f2((pageHeight - y) * k), 
                'm', 
                f2((x + rx) * k), 
                f2((pageHeight - (y - ly)) * k), 
                f2((x + lx) * k), 
                f2((pageHeight - (y - ry)) * k), 
                f2(x * k), 
                f2((pageHeight - (y - ry)) * k), 
                'c' 
            ].join(' ')); 
            out([ 
                f2((x - lx) * k), 
                f2((pageHeight - (y - ry)) * k), 
                f2((x - rx) * k), 
                f2((pageHeight - (y - ly)) * k), 
                f2((x - rx) * k), 
                f2((pageHeight - y) * k), 
                'c' 
            ].join(' ')); 
            out([ 
                f2((x - rx) * k), 
                f2((pageHeight - (y + ly)) * k), 
                f2((x - lx) * k), 
                f2((pageHeight - (y + ry)) * k), 
                f2(x * k), 
                f2((pageHeight - (y + ry)) * k), 
                'c' 
            ].join(' ')); 
            out([ 
                f2((x + lx) * k), 
                f2((pageHeight - (y + ry)) * k), 
                f2((x + rx) * k), 
                f2((pageHeight - (y + ly)) * k), 
                f2((x + rx) * k), 
                f2((pageHeight - y) * k), 
                'c' 
            ].join(' ')); 


            if (style !== null) { 
                out(getStyle(style)); 
            } 


            return this; 
        }; 


        /** 
         * Adds an circle to PDF 
         * 
         * @param {Number} x Coordinate (in units declared at inception of PDF document) against left edge of the page 
         * @param {Number} y Coordinate (in units declared at inception of PDF document) against upper edge of the page 
         * @param {Number} r Radius (in units declared at inception of PDF document) 
         * @param {String} style A string specifying the painting style or null.  Valid styles include: 'S' [default] - stroke, 'F' - fill,  and 'DF' (or 'FD') -  fill then stroke. A null value postpones setting the style so that a shape may be composed using multiple method calls. The last drawing method call used to define the shape should not have a null style argument. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name circle 
         */ 
        API.circle = function (x, y, r, style) { 
            return this.ellipse(x, y, r, r, style); 
        }; 


        /** 
         * Adds a properties to the PDF document 
         * 
         * @param {Object} A property_name-to-property_value object structure. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setProperties 
         */ 
        API.setProperties = function (properties) { 
            // copying only those properties we can render. 
            for (var property in documentProperties) { 
                if (documentProperties.hasOwnProperty(property) && properties[property]) { 
                    documentProperties[property] = properties[property]; 
                } 
            } 
            return this; 
        }; 


        /** 
         * Sets font size for upcoming text elements. 
         * 
         * @param {Number} size Font size in points. 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setFontSize 
         */ 
        API.setFontSize = function (size) { 
            activeFontSize = size; 
            return this; 
        }; 


        /** 
         * Sets text font face, variant for upcoming text elements. 
         * See output of jsPDF.getFontList() for possible font names, styles. 
         * 
         * @param {String} fontName Font name or family. Example: "times" 
         * @param {String} fontStyle Font style or variant. Example: "italic" 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setFont 
         */ 
        API.setFont = function (fontName, fontStyle) { 
            activeFontKey = getFont(fontName, fontStyle); 
            // if font is not found, the above line blows up and we never go further 
            return this; 
        }; 


        /** 
         * Switches font style or variant for upcoming text elements, 
         * while keeping the font face or family same. 
         * See output of jsPDF.getFontList() for possible font names, styles. 
         * 
         * @param {String} style Font style or variant. Example: "italic" 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setFontStyle 
         */ 
        API.setFontStyle = API.setFontType = function (style) { 
            activeFontKey = getFont(undefined, style); 
            // if font is not found, the above line blows up and we never go further 
            return this; 
        }; 


        /** 
         * Returns an object - a tree of fontName to fontStyle relationships available to 
         * active PDF document. 
         * 
         * @public 
         * @function 
         * @returns {Object} Like {'times':['normal', 'italic', ... ], 'arial':['normal', 'bold', ... ], ... } 
         * @methodOf jsPDF# 
         * @name getFontList 
         */ 
        API.getFontList = function () { 
            // TODO: iterate over fonts array or return copy of fontmap instead in case more are ever added. 
            var list = {}, fontName, fontStyle, tmp; 


            for (fontName in fontmap) { 
                if (fontmap.hasOwnProperty(fontName)) { 
                    list[fontName] = tmp = []; 
                    for (fontStyle in fontmap[fontName]) { 
                        if (fontmap[fontName].hasOwnProperty(fontStyle)) { 
                            tmp.push(fontStyle); 
                        } 
                    } 
                } 
            } 


            return list; 
        }; 


        /** 
         * Add a custom font. 
         * 
         * @param {String} Postscript name of the Font.  Example: "Menlo-Regular" 
         * @param {String} Name of font-family from @font-face definition.  Example: "Menlo Regular" 
         * @param {String} Font style.  Example: "normal" 
         * @function 
         * @returns the {fontKey} (same as the internal method) 
         * @methodOf jsPDF# 
         * @name addFont 
         */ 
        API.addFont = function (postScriptName, fontName, fontStyle) { 
            addFont(postScriptName, fontName, fontStyle, 'StandardEncoding'); 
        }; 


        /** 
         * Sets line width for upcoming lines. 
         * 
         * @param {Number} width Line width (in units declared at inception of PDF document) 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setLineWidth 
         */ 
        API.setLineWidth = function (width) { 
            out((width * k).toFixed(2) + ' w'); 
            return this; 
        }; 


        /** 
         * Sets the stroke color for upcoming elements. 
         * 
         * Depending on the number of arguments given, Gray, RGB, or CMYK 
         * color space is implied. 
         * 
         * When only ch1 is given, "Gray" color space is implied and it 
         * must be a value in the range from 0.00 (solid black) to to 1.00 (white) 
         * if values are communicated as String types, or in range from 0 (black) 
         * to 255 (white) if communicated as Number type. 
         * The RGB-like 0-255 range is provided for backward compatibility. 
         * 
         * When only ch1,ch2,ch3 are given, "RGB" color space is implied and each 
         * value must be in the range from 0.00 (minimum intensity) to to 1.00 
         * (max intensity) if values are communicated as String types, or 
         * from 0 (min intensity) to to 255 (max intensity) if values are communicated 
         * as Number types. 
         * The RGB-like 0-255 range is provided for backward compatibility. 
         * 
         * When ch1,ch2,ch3,ch4 are given, "CMYK" color space is implied and each 
         * value must be a in the range from 0.00 (0% concentration) to to 
         * 1.00 (100% concentration) 
         * 
         * Because JavaScript treats fixed point numbers badly (rounds to 
         * floating point nearest to binary representation) it is highly advised to 
         * communicate the fractional numbers as String types, not JavaScript Number type. 
         * 
         * @param {Number|String} ch1 Color channel value 
         * @param {Number|String} ch2 Color channel value 
         * @param {Number|String} ch3 Color channel value 
         * @param {Number|String} ch4 Color channel value 
         * 
         * @function 
         * @returns {jsPDF} 
         * @methodOf jsPDF# 
         * @name setDrawColor 
         */ 
        API.setDrawColor = function (ch1, ch2, ch3, ch4) { 
            var color; 
            if (ch2 === undefined || (ch4 === undefined && ch1 === ch2 === ch3)) { 
                // Gray color space. 
                if (typeof ch1 === 'string') { 
                    color = ch1 + ' G'; 
                } else { 
                    color = f2(ch1 / 255) + ' G'; 
                } 
             } else if (ch4 === undefined) { 
                 // RGB 
                 if (typeof ch1 === 'string') { 
                     color = [ch1, ch2, ch3, 'RG'].join(' '); 
                 } else { 
                     color = [f2(ch1 / 255), f2(ch2 / 255), f2(ch3 / 255), 'RG'].join(' '); 
                 } 
             } else { 
                 // CMYK 
                 if (typeof ch1 === 'string') { 
                     color = [ch1, ch2, ch3, ch4, 'K'].join(' '); 
                 } else { 
                     color = [f2(ch1), f2(ch2), f2(ch3), f2(ch4), 'K'].join(' '); 
                 } 
             } 
 

             out(color); 
             return this; 
         }; 
 

         /** 
          * Sets the fill color for upcoming elements. 
          * 
          * Depending on the number of arguments given, Gray, RGB, or CMYK 
          * color space is implied. 
          * 
          * When only ch1 is given, "Gray" color space is implied and it 
          * must be a value in the range from 0.00 (solid black) to to 1.00 (white) 
          * if values are communicated as String types, or in range from 0 (black) 
          * to 255 (white) if communicated as Number type. 
          * The RGB-like 0-255 range is provided for backward compatibility. 
          * 
          * When only ch1,ch2,ch3 are given, "RGB" color space is implied and each 
          * value must be in the range from 0.00 (minimum intensity) to to 1.00 
          * (max intensity) if values are communicated as String types, or 
          * from 0 (min intensity) to to 255 (max intensity) if values are communicated 
          * as Number types. 
          * The RGB-like 0-255 range is provided for backward compatibility. 
          * 
          * When ch1,ch2,ch3,ch4 are given, "CMYK" color space is implied and each 
          * value must be a in the range from 0.00 (0% concentration) to to 
          * 1.00 (100% concentration) 
          * 
          * Because JavaScript treats fixed point numbers badly (rounds to 
          * floating point nearest to binary representation) it is highly advised to 
          * communicate the fractional numbers as String types, not JavaScript Number type. 
          * 
          * @param {Number|String} ch1 Color channel value 
          * @param {Number|String} ch2 Color channel value 
          * @param {Number|String} ch3 Color channel value 
          * @param {Number|String} ch4 Color channel value 
          * 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name setFillColor 
          */ 
         API.setFillColor = function (ch1, ch2, ch3, ch4) { 
             var color; 
 

             if (ch2 === undefined || (ch4 === undefined && ch1 === ch2 === ch3)) { 
                 // Gray color space. 
                 if (typeof ch1 === 'string') { 
                     color = ch1 + ' g'; 
                 } else { 
                     color = f2(ch1 / 255) + ' g'; 
                 } 
             } else if (ch4 === undefined || typeof ch4 === 'object') { 
                 // RGB 
                 if (typeof ch1 === 'string') { 
                     color = [ch1, ch2, ch3, 'rg'].join(' '); 
                 } else { 
                     color = [f2(ch1 / 255), f2(ch2 / 255), f2(ch3 / 255), 'rg'].join(' '); 
                 } 
                 if (ch4 && ch4.a === 0) { 
                     //TODO Implement transparency. 
                     //WORKAROUND use white for now 
                     color = ['255', '255', '255', 'rg'].join(' '); 
                 } 
             } else { 
                 // CMYK 
                 if (typeof ch1 === 'string') { 
                     color = [ch1, ch2, ch3, ch4, 'k'].join(' '); 
                 } else { 
                     color = [f2(ch1), f2(ch2), f2(ch3), f2(ch4), 'k'].join(' '); 
                 } 
             } 
 

             out(color); 
             return this; 
         }; 
 

         /** 
          * Sets the text color for upcoming elements. 
          * If only one, first argument is given, 
          * treats the value as gray-scale color value. 
          * 
          * @param {Number} r Red channel color value in range 0-255 or {String} r color value in hexadecimal, example: '#FFFFFF' 
          * @param {Number} g Green channel color value in range 0-255 
          * @param {Number} b Blue channel color value in range 0-255 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name setTextColor 
          */ 
         API.setTextColor = function (r, g, b) { 
             if ((typeof r === 'string') && /^#[0-9A-Fa-f]{6}$/.test(r)) { 
                 var hex = parseInt(r.substr(1), 16); 
                 r = (hex >> 16) & 255; 
                 g = (hex >> 8) & 255; 
                 b = (hex & 255); 
             } 
 

             if ((r === 0 && g === 0 && b === 0) || (typeof g === 'undefined')) { 
                 textColor = f3(r / 255) + ' g'; 
             } else { 
                 textColor = [f3(r / 255), f3(g / 255), f3(b / 255), 'rg'].join(' '); 
             } 
             return this; 
         }; 
 

         /** 
          * Is an Object providing a mapping from human-readable to 
          * integer flag values designating the varieties of line cap 
          * and join styles. 
          * 
          * @returns {Object} 
          * @fieldOf jsPDF# 
          * @name CapJoinStyles 
          */ 
         API.CapJoinStyles = { 
             0: 0, 
             'butt': 0, 
             'but': 0, 
             'miter': 0, 
             1: 1, 
             'round': 1, 
             'rounded': 1, 
             'circle': 1, 
             2: 2, 
             'projecting': 2, 
             'project': 2, 
             'square': 2, 
             'bevel': 2 
         }; 
 

         /** 
          * Sets the line cap styles 
          * See {jsPDF.CapJoinStyles} for variants 
          * 
          * @param {String|Number} style A string or number identifying the type of line cap 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name setLineCap 
          */ 
         API.setLineCap = function (style) { 
             var id = this.CapJoinStyles[style]; 
             if (id === undefined) { 
                 throw new Error("Line cap style of '" + style + "' is not recognized. See or extend .CapJoinStyles property for valid styles"); 
             } 
             lineCapID = id; 
             out(id + ' J'); 
 

             return this; 
         }; 
 

         /** 
          * Sets the line join styles 
          * See {jsPDF.CapJoinStyles} for variants 
          * 
          * @param {String|Number} style A string or number identifying the type of line join 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name setLineJoin 
          */ 
         API.setLineJoin = function (style) { 
             var id = this.CapJoinStyles[style]; 
             if (id === undefined) { 
                 throw new Error("Line join style of '" + style + "' is not recognized. See or extend .CapJoinStyles property for valid styles"); 
             } 
             lineJoinID = id; 
             out(id + ' j'); 
 

             return this; 
         }; 
 

         // Output is both an internal (for plugins) and external function 
         API.output = output; 
 

         /** 
          * Saves as PDF document. An alias of jsPDF.output('save', 'filename.pdf') 
          * @param  {String} filename The filename including extension. 
          * 
          * @function 
          * @returns {jsPDF} 
          * @methodOf jsPDF# 
          * @name save 
          */ 
         API.save = function (filename) { 
             API.output('save', filename); 
         }; 
 

         // applying plugins (more methods) ON TOP of built-in API. 
         // this is intentional as we allow plugins to override 
         // built-ins 
         for (var plugin in jsPDF.API) { 
             if (jsPDF.API.hasOwnProperty(plugin)) { 
                 if (plugin === 'events' && jsPDF.API.events.length) { 
                     (function (events, newEvents) { 
 

                         // jsPDF.API.events is a JS Array of Arrays 
                         // where each Array is a pair of event name, handler 
                         // Events were added by plugins to the jsPDF instantiator. 
                         // These are always added to the new instance and some ran 
                         // during instantiation. 
                         var eventname, handler_and_args, i; 
 

                         for (i = newEvents.length - 1; i !== -1; i--) { 
                             // subscribe takes 3 args: 'topic', function, runonce_flag 
                             // if undefined, runonce is false. 
                             // users can attach callback directly, 
                             // or they can attach an array with [callback, runonce_flag] 
                             // that's what the "apply" magic is for below. 
                             eventname = newEvents[i][0]; 
                             handler_and_args = newEvents[i][1]; 
                             events.subscribe.apply( 
                                 events, 
                                 [eventname].concat( 
                                     typeof handler_and_args === 'function' ? 
                                         [handler_and_args] : handler_and_args)); 
                         } 
                     }(events, jsPDF.API.events)); 
                 } else { 
                     API[plugin] = jsPDF.API[plugin]; 
                 } 
             } 
         } 
 

         ////////////////////////////////////////////////////// 
         // continuing initialization of jsPDF Document object 
         ////////////////////////////////////////////////////// 
         // Add the first page automatically 
         addFonts(); 
         activeFontKey = 'F1'; 
         _addPage(format, orientation); 
 

         events.publish('initialized'); 
         return API; 
     } 
 

     /** 
      * jsPDF.API is a STATIC property of jsPDF class. 
      * jsPDF.API is an object you can add methods and properties to. 
      * The methods / properties you add will show up in new jsPDF objects. 
      * 
      * One property is prepopulated. It is the 'events' Object. Plugin authors can add topics, 
      * callbacks to this object. These will be reassigned to all new instances of jsPDF. 
      * Examples: 
      * jsPDF.API.events['initialized'] = function(){ 'this' is API object } 
      * jsPDF.API.events['addFont'] = function(added_font_object){ 'this' is API object } 
      * 
      * @static 
      * @public 
      * @memberOf jsPDF 
      * @name API 
      * 
      * @example 
      * jsPDF.API.mymethod = function(){ 
 	 *   // 'this' will be ref to internal API object. see jsPDF source 
 	 *   // , so you can refer to built-in methods like so: 
 	 *   //     this.line(....) 
 	 *   //     this.text(....) 
 	 * } 
      * var pdfdoc = new jsPDF() 
      * pdfdoc.mymethod() // <- !!!!!! 
      */ 
     jsPDF.API = {events: []}; 
     jsPDF.version = "1.0.0-trunk"; 
 

     if (typeof define === 'function' && define.amd) { 
         define('jsPDF', function () { 
             return jsPDF; 
         }); 
     } else if (typeof module !== 'undefined' && module.exports) { 
         module.exports = jsPDF; 
     } else { 
         global.jsPDF = jsPDF; 
     } 
     return jsPDF; 
 }(typeof self !== "undefined" && self || typeof window !== "undefined" && window || this)); 

 
 /* FileSaver.js
  * A saveAs() FileSaver implementation.
  * 1.3.2
  * 2016-06-16 18:25:19
  *
  * By Eli Grey, http://eligrey.com
  * License: MIT
  *   See https://github.com/eligrey/FileSaver.js/blob/master/LICENSE.md
  */

 /*global self */
 /*jslint bitwise: true, indent: 4, laxbreak: true, laxcomma: true, smarttabs: true, plusplus: true */

 /*! @source http://purl.eligrey.com/github/FileSaver.js/blob/master/FileSaver.js */

 var saveAs = saveAs || (function(view) {
 	"use strict";
 	// IE <10 is explicitly unsupported
 	if (typeof view === "undefined" || typeof navigator !== "undefined" && /MSIE [1-9]\./.test(navigator.userAgent)) {
 		return;
 	}
 	var
 		  doc = view.document
 		  // only get URL when necessary in case Blob.js hasn't overridden it yet
 		, get_URL = function() {
 			return view.URL || view.webkitURL || view;
 		}
 		, save_link = doc.createElementNS("http://www.w3.org/1999/xhtml", "a")
 		, can_use_save_link = "download" in save_link
 		, click = function(node) {
 			var event = new MouseEvent("click");
 			node.dispatchEvent(event);
 		}
 		, is_safari = /constructor/i.test(view.HTMLElement)
 		, is_chrome_ios =/CriOS\/[\d]+/.test(navigator.userAgent)
 		, throw_outside = function(ex) {
 			(view.setImmediate || view.setTimeout)(function() {
 				throw ex;
 			}, 0);
 		}
 		, force_saveable_type = "application/octet-stream"
 		// the Blob API is fundamentally broken as there is no "downloadfinished" event to subscribe to
 		, arbitrary_revoke_timeout = 1000 * 40 // in ms
 		, revoke = function(file) {
 			var revoker = function() {
 				if (typeof file === "string") { // file is an object URL
 					get_URL().revokeObjectURL(file);
 				} else { // file is a File
 					file.remove();
 				}
 			};
 			setTimeout(revoker, arbitrary_revoke_timeout);
 		}
 		, dispatch = function(filesaver, event_types, event) {
 			event_types = [].concat(event_types);
 			var i = event_types.length;
 			while (i--) {
 				var listener = filesaver["on" + event_types[i]];
 				if (typeof listener === "function") {
 					try {
 						listener.call(filesaver, event || filesaver);
 					} catch (ex) {
 						throw_outside(ex);
 					}
 				}
 			}
 		}
 		, auto_bom = function(blob) {
 			// prepend BOM for UTF-8 XML and text/* types (including HTML)
 			// note: your browser will automatically convert UTF-16 U+FEFF to EF BB BF
 			if (/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
 				return new Blob([String.fromCharCode(0xFEFF), blob], {type: blob.type});
 			}
 			return blob;
 		}
 		, FileSaver = function(blob, name, no_auto_bom) {
 			if (!no_auto_bom) {
 				blob = auto_bom(blob);
 			}
 			// First try a.download, then web filesystem, then object URLs
 			var
 				  filesaver = this
 				, type = blob.type
 				, force = type === force_saveable_type
 				, object_url
 				, dispatch_all = function() {
 					dispatch(filesaver, "writestart progress write writeend".split(" "));
 				}
 				// on any filesys errors revert to saving with object URLs
 				, fs_error = function() {
 					if ((is_chrome_ios || (force && is_safari)) && view.FileReader) {
 						// Safari doesn't allow downloading of blob urls
 						var reader = new FileReader();
 						reader.onloadend = function() {
 							var url = is_chrome_ios ? reader.result : reader.result.replace(/^data:[^;]*;/, 'data:attachment/file;');
 							var popup = view.open(url, '_blank');
 							if(!popup) view.location.href = url;
 							url=undefined; // release reference before dispatching
 							filesaver.readyState = filesaver.DONE;
 							dispatch_all();
 						};
 						reader.readAsDataURL(blob);
 						filesaver.readyState = filesaver.INIT;
 						return;
 					}
 					// don't create more object URLs than needed
 					if (!object_url) {
 						object_url = get_URL().createObjectURL(blob);
 					}
 					if (force) {
 						view.location.href = object_url;
 					} else {
 						var opened = view.open(object_url, "_blank");
 						if (!opened) {
 							// Apple does not allow window.open, see https://developer.apple.com/library/safari/documentation/Tools/Conceptual/SafariExtensionGuide/WorkingwithWindowsandTabs/WorkingwithWindowsandTabs.html
 							view.location.href = object_url;
 						}
 					}
 					filesaver.readyState = filesaver.DONE;
 					dispatch_all();
 					revoke(object_url);
 				}
 			;
 			filesaver.readyState = filesaver.INIT;

 			if (can_use_save_link) {
 				object_url = get_URL().createObjectURL(blob);
 				setTimeout(function() {
 					save_link.href = object_url;
 					save_link.download = name;
 					click(save_link);
 					dispatch_all();
 					revoke(object_url);
 					filesaver.readyState = filesaver.DONE;
 				});
 				return;
 			}

 			fs_error();
 		}
 		, FS_proto = FileSaver.prototype
 		, saveAs = function(blob, name, no_auto_bom) {
 			return new FileSaver(blob, name || blob.name || "download", no_auto_bom);
 		}
 	;
 	// IE 10+ (native saveAs)
 	if (typeof navigator !== "undefined" && navigator.msSaveOrOpenBlob) {
 		return function(blob, name, no_auto_bom) {
 			name = name || blob.name || "download";

 			if (!no_auto_bom) {
 				blob = auto_bom(blob);
 			}
 			return navigator.msSaveOrOpenBlob(blob, name);
 		};
 	}

 	FS_proto.abort = function(){};
 	FS_proto.readyState = FS_proto.INIT = 0;
 	FS_proto.WRITING = 1;
 	FS_proto.DONE = 2;

 	FS_proto.error =
 	FS_proto.onwritestart =
 	FS_proto.onprogress =
 	FS_proto.onwrite =
 	FS_proto.onabort =
 	FS_proto.onerror =
 	FS_proto.onwriteend =
 		null;

 	return saveAs;
 }(
 	   typeof self !== "undefined" && self
 	|| typeof window !== "undefined" && window
 	|| this.content
 ));
 // `self` is undefined in Firefox for Android content script context
 // while `this` is nsIContentFrameMessageManager
 // with an attribute `content` that corresponds to the window

 if (typeof module !== "undefined" && module.exports) {
   module.exports.saveAs = saveAs;
 } else if ((typeof define !== "undefined" && define !== null) && (define.amd !== null)) {
   define([], function() {
     return saveAs;
   });
 }
 /** @preserve 
  * jsPDF fromHTML plugin. BETA stage. API subject to change. Needs browser 
  * Copyright (c) 2012 Willow Systems Corporation, willow-systems.com 
  *               2014 Juan Pablo Gaviria, https://github.com/juanpgaviria 
  *               2014 Diego Casorran, https://github.com/diegocr 
  *               2014 Daniel Husar, https://github.com/danielhusar 
  *               2014 Wolfgang Gassler, https://github.com/woolfg 
  *               2014 Steven Spungin, https://github.com/flamenco 
  * 
   * Permission is hereby granted, free of charge, to any person obtaining 
   * a copy of this software and associated documentation files (the 
   * "Software"), to deal in the Software without restriction, including 
   * without limitation the rights to use, copy, modify, merge, publish, 
   * distribute, sublicense, and/or sell copies of the Software, and to 
   * permit persons to whom the Software is furnished to do so, subject to 
   * the following conditions: 
   * 
   * The above copyright notice and this permission notice shall be 
   * included in all copies or substantial portions of the Software. 
   * 
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, 
   * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF 
   * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND 
   * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE 
   * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION 
   * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION 
   * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. 
   * ==================================================================== 
   */ 
  

  (function (jsPDFAPI) { 
  	var clone, 
  	DrillForContent, 
  	FontNameDB, 
  	FontStyleMap, 
  	TextAlignMap, 
  	FontWeightMap, 
  	FloatMap, 
  	ClearMap, 
  	GetCSS, 
  	PurgeWhiteSpace, 
  	Renderer, 
  	ResolveFont, 
  	ResolveUnitedNumber, 
  	UnitedNumberMap, 
  	elementHandledElsewhere, 
  	images, 
  	loadImgs, 
  	checkForFooter, 
  	process, 
  	tableToJson; 
  	clone = (function () { 
  		return function (obj) { 
  			Clone.prototype = obj; 
  			return new Clone() 
  		}; 
  		function Clone() {} 
  	})(); 
  	PurgeWhiteSpace = function (array) { 
  		var fragment, 
  		i, 
  		l, 
  		lTrimmed, 
  		r, 
  		rTrimmed, 
  		trailingSpace; 
  		i = 0; 
  		l = array.length; 
  		fragment = void 0; 
  		lTrimmed = false; 
  		rTrimmed = false; 
  		while (!lTrimmed && i !== l) { 
  			fragment = array[i] = array[i].trimLeft(); 
  			if (fragment) { 
  				lTrimmed = true; 
  			} 
  			i++; 
  		} 
  		i = l - 1; 
  		while (l && !rTrimmed && i !== -1) { 
  			fragment = array[i] = array[i].trimRight(); 
  			if (fragment) { 
  				rTrimmed = true; 
  			} 
  			i--; 
  		} 
  		r = /\s+$/g; 
  		trailingSpace = true; 
  		i = 0; 
  		while (i !== l) { 
  			// Leave the line breaks intact 
  			if (array[i] != "\u2028") { 
  				fragment = array[i].replace(/\s+/g, " "); 
  				if (trailingSpace) { 
  					fragment = fragment.trimLeft(); 
  				} 
  				if (fragment) { 
  					trailingSpace = r.test(fragment); 
  				} 
 				array[i] = fragment; 
 			} 
 			i++; 
 		} 
 		return array; 
 	}; 
 	Renderer = function (pdf, x, y, settings) { 
 		this.pdf = pdf; 
 		this.x = x; 
 		this.y = y; 
 		this.settings = settings; 
 		//list of functions which are called after each element-rendering process 
 		this.watchFunctions = []; 
 		this.init(); 
 		return this; 
 	}; 
 	ResolveFont = function (css_font_family_string) { 
 		var name, 
 		part, 
 		parts; 
 		name = void 0; 
 		parts = css_font_family_string.split(","); 
 		part = parts.shift(); 
 		while (!name && part) { 
 			name = FontNameDB[part.trim().toLowerCase()]; 
 			part = parts.shift(); 
 		} 
 		return name; 
 	}; 
 	ResolveUnitedNumber = function (css_line_height_string) { 


 		//IE8 issues 
 		css_line_height_string = css_line_height_string === "auto" ? "0px" : css_line_height_string; 
 		if (css_line_height_string.indexOf("em") > -1 && !isNaN(Number(css_line_height_string.replace("em", "")))) { 
 			css_line_height_string = Number(css_line_height_string.replace("em", "")) * 18.719 + "px"; 
 		} 
 		if (css_line_height_string.indexOf("pt") > -1 && !isNaN(Number(css_line_height_string.replace("pt", "")))) { 
 			css_line_height_string = Number(css_line_height_string.replace("pt", "")) * 1.333 + "px"; 
 		} 


 		var normal, 
 		undef, 
 		value; 
 		undef = void 0; 
 		normal = 16.00; 
 		value = UnitedNumberMap[css_line_height_string]; 
 		if (value) { 
 			return value; 
 		} 
 		value = { 
 			"xx-small"  :  9, 
 			"x-small"   : 11, 
 			small       : 13, 
 			medium      : 16, 
 			large       : 19, 
 			"x-large"   : 23, 
 			"xx-large"  : 28, 
 			auto        :  0 
 		}[{ css_line_height_string : css_line_height_string }]; 


 		if (value !== undef) { 
 			return UnitedNumberMap[css_line_height_string] = value / normal; 
 		} 
 		if (value = parseFloat(css_line_height_string)) { 
 			return UnitedNumberMap[css_line_height_string] = value / normal; 
 		} 
 		value = css_line_height_string.match(/([\d\.]+)(px)/); 
 		if (value.length === 3) { 
 			return UnitedNumberMap[css_line_height_string] = parseFloat(value[1]) / normal; 
 		} 
 		return UnitedNumberMap[css_line_height_string] = 1; 
 	}; 
 	GetCSS = function (element) { 
 		var css,tmp,computedCSSElement; 
 		computedCSSElement = (function (el) { 
 			var compCSS; 
 			compCSS = (function (el) { 
 				if (document.defaultView && document.defaultView.getComputedStyle) { 
 					return document.defaultView.getComputedStyle(el, null); 
 				} else if (el.currentStyle) { 
 					return el.currentStyle; 
 				} else { 
 					return el.style; 
 				} 
 			})(el); 
 			return function (prop) { 
 				prop = prop.replace(/-\D/g, function (match) { 
 					return match.charAt(1).toUpperCase(); 
 				}); 
 				return compCSS[prop]; 
 			}; 
 	})(element); 
 	css = {}; 
 	tmp = void 0; 
 	css["font-family"] = ResolveFont(computedCSSElement("font-family")) || "times"; 
 	css["font-style"] = FontStyleMap[computedCSSElement("font-style")] || "normal"; 
 	css["text-align"] = TextAlignMap[computedCSSElement("text-align")] || "left"; 
 	tmp = FontWeightMap[computedCSSElement("font-weight")] || "normal"; 
 	if (tmp === "bold") { 
 		if (css["font-style"] === "normal") { 
 			css["font-style"] = tmp; 
 		} else { 
 			css["font-style"] = tmp + css["font-style"]; 
 		} 
 	} 
 	css["font-size"] = ResolveUnitedNumber(computedCSSElement("font-size")) || 1; 
 	css["line-height"] = ResolveUnitedNumber(computedCSSElement("line-height")) || 1; 
 	css["display"] = (computedCSSElement("display") === "inline" ? "inline" : "block"); 


 	tmp = (css["display"] === "block"); 
 	css["margin-top"]     = tmp && ResolveUnitedNumber(computedCSSElement("margin-top"))     || 0; 
 	css["margin-bottom"]  = tmp && ResolveUnitedNumber(computedCSSElement("margin-bottom"))  || 0; 
 	css["padding-top"]    = tmp && ResolveUnitedNumber(computedCSSElement("padding-top"))    || 0; 
 	css["padding-bottom"] = tmp && ResolveUnitedNumber(computedCSSElement("padding-bottom")) || 0; 
 	css["margin-left"]    = tmp && ResolveUnitedNumber(computedCSSElement("margin-left"))    || 0; 
 	css["margin-right"]   = tmp && ResolveUnitedNumber(computedCSSElement("margin-right"))   || 0; 
 	css["padding-left"]   = tmp && ResolveUnitedNumber(computedCSSElement("padding-left"))   || 0; 
 	css["padding-right"]  = tmp && ResolveUnitedNumber(computedCSSElement("padding-right"))  || 0; 


 	css["page-break-before"] = computedCSSElement("page-break-before") || "auto"; 


 	//float and clearing of floats 
 	css["float"] = FloatMap[computedCSSElement("cssFloat")] || "none"; 
 	css["clear"] = ClearMap[computedCSSElement("clear")] || "none"; 
 	 
 	css["color"]  = computedCSSElement("color"); 


 	return css; 
 	}; 
 	elementHandledElsewhere = function (element, renderer, elementHandlers) { 
 		var handlers, 
 		i, 
 		isHandledElsewhere, 
 		l, 
 		t; 
 		isHandledElsewhere = false; 
 		i = void 0; 
 		l = void 0; 
 		t = void 0; 
 		handlers = elementHandlers["#" + element.id]; 
 		if (handlers) { 
 			if (typeof handlers === "function") { 
 				isHandledElsewhere = handlers(element, renderer); 
 			} else { 
 				i = 0; 
 				l = handlers.length; 
 				while (!isHandledElsewhere && i !== l) { 
 					isHandledElsewhere = handlers[i](element, renderer); 
 					i++; 
 				} 
 			} 
 		} 
 		handlers = elementHandlers[element.nodeName]; 
 		if (!isHandledElsewhere && handlers) { 
 			if (typeof handlers === "function") { 
 				isHandledElsewhere = handlers(element, renderer); 
 			} else { 
 				i = 0; 
 				l = handlers.length; 
 				while (!isHandledElsewhere && i !== l) { 
 					isHandledElsewhere = handlers[i](element, renderer); 
 					i++; 
 				} 
 			} 
 		} 
 		return isHandledElsewhere; 
 	}; 
 	tableToJson = function (table, renderer) { 
 		var data, 
 		headers, 
 		i, 
 		j, 
 		rowData, 
 		tableRow, 
 		table_obj, 
 		table_with, 
 		cell, 
 		l; 
 		data = []; 
 		headers = []; 
 		i = 0; 
 		l = table.rows[0].cells.length; 
 		table_with = table.clientWidth; 
 		while (i < l) { 
 			cell = table.rows[0].cells[i]; 
 			headers[i] = { 
 				name : cell.textContent.toLowerCase().replace(/\s+/g, ''), 
 				prompt : cell.textContent.replace(/\r?\n/g, ''), 
 				width : (cell.clientWidth / table_with) * renderer.pdf.internal.pageSize.width 
 			}; 
 			i++; 
 		} 
 		i = 1; 
 		while (i < table.rows.length) { 
 			tableRow = table.rows[i]; 
 			rowData = {}; 
 			j = 0; 
 			while (j < tableRow.cells.length) { 
 				rowData[headers[j].name] = tableRow.cells[j].textContent.replace(/\r?\n/g, ''); 
 				j++; 
 			} 
 			data.push(rowData); 
 			i++; 
 		} 
 		return table_obj = { 
 			rows : data, 
 			headers : headers 
 		}; 
 	}; 
 	var SkipNode = { 
 		SCRIPT   : 1, 
 		STYLE    : 1, 
 		NOSCRIPT : 1, 
 		OBJECT   : 1, 
 		EMBED    : 1, 
 		SELECT   : 1 
 	}; 
 	var listCount = 1; 
 	DrillForContent = function (element, renderer, elementHandlers) { 
 		var cn, 
 		cns, 
 		fragmentCSS, 
 		i, 
 		isBlock, 
 		l, 
 		px2pt, 
 		table2json, 
 		cb; 
 		cns = element.childNodes; 
 		cn = void 0; 
 		fragmentCSS = GetCSS(element); 
 		isBlock = fragmentCSS.display === "block"; 
 		if (isBlock) { 
 			renderer.setBlockBoundary(); 
 			renderer.setBlockStyle(fragmentCSS); 
 		} 
 		px2pt = 0.264583 * 72 / 25.4; 
 		i = 0; 
 		l = cns.length; 
 		while (i < l) { 
 			cn = cns[i]; 
 			if (typeof cn === "object") { 


 				//execute all watcher functions to e.g. reset floating 
 				renderer.executeWatchFunctions(cn); 


 				/*** HEADER rendering **/ 
 				if (cn.nodeType === 1 && cn.nodeName === 'HEADER') { 
 					var header = cn; 
 					//store old top margin 
 					var oldMarginTop = renderer.pdf.margins_doc.top; 
 					//subscribe for new page event and render header first on every page 
 					renderer.pdf.internal.events.subscribe('addPage', function (pageInfo) { 
 						//set current y position to old margin 
 						renderer.y = oldMarginTop; 
 						//render all child nodes of the header element 
 						DrillForContent(header, renderer, elementHandlers); 
 						//set margin to old margin + rendered header + 10 space to prevent overlapping 
 						//important for other plugins (e.g. table) to start rendering at correct position after header 
 						renderer.pdf.margins_doc.top = renderer.y + 10; 
 						renderer.y += 10; 
 					}, false); 
 				} 


 				if (cn.nodeType === 8 && cn.nodeName === "#comment") { 
 					if (~cn.textContent.indexOf("ADD_PAGE")) { 
 						renderer.pdf.addPage(); 
 						renderer.y = renderer.pdf.margins_doc.top; 
 					} 


 				} else if (cn.nodeType === 1 && !SkipNode[cn.nodeName]) { 
 					/*** IMAGE RENDERING ***/ 
 					var cached_image; 
 					if (cn.nodeName === "IMG") { 
 						var url = cn.getAttribute("src"); 
 						cached_image = images[renderer.pdf.sHashCode(url) || url]; 
 					} 
 					if (cached_image) { 
 						if ((renderer.pdf.internal.pageSize.height - renderer.pdf.margins_doc.bottom < renderer.y + cn.height) && (renderer.y > renderer.pdf.margins_doc.top)) { 
 							renderer.pdf.addPage(); 
 							renderer.y = renderer.pdf.margins_doc.top; 
 							//check if we have to set back some values due to e.g. header rendering for new page 
 							renderer.executeWatchFunctions(cn); 
 						} 


 						var imagesCSS = GetCSS(cn); 
 						var imageX = renderer.x; 
 						var fontToUnitRatio = 12 / renderer.pdf.internal.scaleFactor; 


 						//define additional paddings, margins which have to be taken into account for margin calculations 
 						var additionalSpaceLeft = (imagesCSS["margin-left"] + imagesCSS["padding-left"])*fontToUnitRatio; 
 						var additionalSpaceRight = (imagesCSS["margin-right"] + imagesCSS["padding-right"])*fontToUnitRatio; 
 						var additionalSpaceTop = (imagesCSS["margin-top"] + imagesCSS["padding-top"])*fontToUnitRatio; 
 						var additionalSpaceBottom = (imagesCSS["margin-bottom"] + imagesCSS["padding-bottom"])*fontToUnitRatio; 


 						//if float is set to right, move the image to the right border 
 						//add space if margin is set 
 						if (imagesCSS['float'] !== undefined && imagesCSS['float'] === 'right') { 
 							imageX += renderer.settings.width - cn.width - additionalSpaceRight; 
 						} else { 
 							imageX +=  additionalSpaceLeft; 
 						} 


 						renderer.pdf.addImage(cached_image, imageX, renderer.y + additionalSpaceTop, cn.width, cn.height); 
 						cached_image = undefined; 
 						//if the float prop is specified we have to float the text around the image 
 						if (imagesCSS['float'] === 'right' || imagesCSS['float'] === 'left') { 
 							//add functiont to set back coordinates after image rendering 
 							renderer.watchFunctions.push((function(diffX , thresholdY, diffWidth, el) { 
 								//undo drawing box adaptions which were set by floating 
 								if (renderer.y >= thresholdY) { 
 									renderer.x += diffX; 
 									renderer.settings.width += diffWidth; 
 									return true; 
 								} else if(el && el.nodeType === 1 && !SkipNode[el.nodeName] && renderer.x+el.width > (renderer.pdf.margins_doc.left + renderer.pdf.margins_doc.width)) { 
 									renderer.x += diffX; 
 									renderer.y = thresholdY; 
 									renderer.settings.width += diffWidth; 
 									return true; 
 								} else { 
 									return false; 
 								} 
 							}).bind(this, (imagesCSS['float'] === 'left') ? -cn.width-additionalSpaceLeft-additionalSpaceRight : 0, renderer.y+cn.height+additionalSpaceTop+additionalSpaceBottom, cn.width)); 
 							//reset floating by clear:both divs 
 							//just set cursorY after the floating element 
 							renderer.watchFunctions.push((function(yPositionAfterFloating, pages, el) { 
 								if (renderer.y < yPositionAfterFloating && pages === renderer.pdf.internal.getNumberOfPages()) { 
 									if (el.nodeType === 1 && GetCSS(el).clear === 'both') { 
 										renderer.y = yPositionAfterFloating; 
 										return true; 
 									} else { 
 										return false; 
 									} 
 								} else { 
 									return true; 
 								} 
 							}).bind(this, renderer.y+cn.height, renderer.pdf.internal.getNumberOfPages())); 


 							//if floating is set we decrease the available width by the image width 
 							renderer.settings.width -= cn.width+additionalSpaceLeft+additionalSpaceRight; 
 							//if left just add the image width to the X coordinate 
 							if (imagesCSS['float'] === 'left') { 
 								renderer.x += cn.width+additionalSpaceLeft+additionalSpaceRight; 
 							} 
 						} else { 
 						//if no floating is set, move the rendering cursor after the image height 
 							renderer.y += cn.height + additionalSpaceTop + additionalSpaceBottom; 
 						} 


 					/*** TABLE RENDERING ***/ 
 					} else if (cn.nodeName === "TABLE") { 
 						table2json = tableToJson(cn, renderer); 
 						renderer.y += 10; 
 						renderer.pdf.table(renderer.x, renderer.y, table2json.rows, table2json.headers, { 
 							autoSize : false, 
 							printHeaders: elementHandlers.printHeaders, 
 							margins: renderer.pdf.margins_doc, 
 							css: GetCSS(cn) 
 						}); 
 						renderer.y = renderer.pdf.lastCellPos.y + renderer.pdf.lastCellPos.h + 20; 
 					} else if (cn.nodeName === "OL" || cn.nodeName === "UL") { 
 						listCount = 1; 
 						if (!elementHandledElsewhere(cn, renderer, elementHandlers)) { 
 							DrillForContent(cn, renderer, elementHandlers); 
 						} 
 						renderer.y += 10; 
 					} else if (cn.nodeName === "LI") { 
 						var temp = renderer.x; 
 						renderer.x += 20 / renderer.pdf.internal.scaleFactor; 
 						renderer.y += 3; 
 						if (!elementHandledElsewhere(cn, renderer, elementHandlers)) { 
 							DrillForContent(cn, renderer, elementHandlers); 
 						} 
 						renderer.x = temp; 
 					} else if (cn.nodeName === "BR") { 
 						renderer.y += fragmentCSS["font-size"] * renderer.pdf.internal.scaleFactor; 
 						renderer.addText("\u2028", clone(fragmentCSS)); 
 					} else { 
 						if (!elementHandledElsewhere(cn, renderer, elementHandlers)) { 
 							DrillForContent(cn, renderer, elementHandlers); 
 						} 
 					} 
 				} else if (cn.nodeType === 3) { 
 					var value = cn.nodeValue; 
 					if (cn.nodeValue && cn.parentNode.nodeName === "LI") { 
 						if (cn.parentNode.parentNode.nodeName === "OL") { 
 							value = listCount++ + '. ' + value; 
 						} else { 
 							var fontSize = fragmentCSS["font-size"]; 
 							offsetX = (3 - fontSize * 0.75) * renderer.pdf.internal.scaleFactor; 
 							offsetY = fontSize * 0.75 * renderer.pdf.internal.scaleFactor; 
 							radius = fontSize * 1.74 / renderer.pdf.internal.scaleFactor; 
 							cb = function (x, y) { 
 								this.pdf.circle(x + offsetX, y + offsetY, radius, 'FD'); 
 							}; 
 						} 
 					} 
 					// Only add the text if the text node is in the body element 
 					if (cn.ownerDocument.body.contains(cn)){ 
 						renderer.addText(value, fragmentCSS);						 
 					} 
 				} else if (typeof cn === "string") { 
 					renderer.addText(cn, fragmentCSS); 
 				} 
 			} 
 			i++; 
 		} 
 		elementHandlers.outY = renderer.y; 


 		if (isBlock) { 
 			return renderer.setBlockBoundary(cb); 
 		} 
 	}; 
 	images = {}; 
 	loadImgs = function (element, renderer, elementHandlers, cb) { 
 		var imgs = element.getElementsByTagName('img'), 
 		l = imgs.length, found_images, 
 		x = 0; 
 		function done() { 
 			renderer.pdf.internal.events.publish('imagesLoaded'); 
 			cb(found_images); 
 		} 
 		function loadImage(url, width, height) { 
 			if (!url) 
 				return; 
 			var img = new Image(); 
 			found_images = ++x; 
 			img.crossOrigin = ''; 
 			img.onerror = img.onload = function () { 
 				if(img.complete) { 
 					//to support data urls in images, set width and height 
 					//as those values are not recognized automatically 
 					if (img.src.indexOf('data:image/') === 0) { 
 						img.width = width || img.width || 0; 
 						img.height = height || img.height || 0; 
 					} 
 					//if valid image add to known images array 
 					if (img.width + img.height) { 
 						var hash = renderer.pdf.sHashCode(url) || url; 
 						images[hash] = images[hash] || img; 
 					} 
 				} 
 				if(!--x) { 
 					done(); 
 				} 
 			}; 
 			img.src = url; 
 		} 
 		while (l--) 
 			loadImage(imgs[l].getAttribute("src"),imgs[l].width,imgs[l].height); 
 		return x || done(); 
 	}; 
 	checkForFooter = function (elem, renderer, elementHandlers) { 
 		//check if we can found a <footer> element 
 		var footer = elem.getElementsByTagName("footer"); 
 		if (footer.length > 0) { 


 			footer = footer[0]; 


 			//bad hack to get height of footer 
 			//creat dummy out and check new y after fake rendering 
 			var oldOut = renderer.pdf.internal.write; 
 			var oldY = renderer.y; 
 			renderer.pdf.internal.write = function () {}; 
 			DrillForContent(footer, renderer, elementHandlers); 
 			var footerHeight = Math.ceil(renderer.y - oldY) + 5; 
 			renderer.y = oldY; 
 			renderer.pdf.internal.write = oldOut; 


 			//add 20% to prevent overlapping 
 			renderer.pdf.margins_doc.bottom += footerHeight; 


 			//Create function render header on every page 
 			var renderFooter = function (pageInfo) { 
 				var pageNumber = pageInfo !== undefined ? pageInfo.pageNumber : 1; 
 				//set current y position to old margin 
 				var oldPosition = renderer.y; 
 				//render all child nodes of the header element 
 				renderer.y = renderer.pdf.internal.pageSize.height - renderer.pdf.margins_doc.bottom; 
 				renderer.pdf.margins_doc.bottom -= footerHeight; 


 				//check if we have to add page numbers 
 				var spans = footer.getElementsByTagName('span'); 
 				for (var i = 0; i < spans.length; ++i) { 
 					//if we find some span element with class pageCounter, set the page 
 					if ((" " + spans[i].className + " ").replace(/[\n\t]/g, " ").indexOf(" pageCounter ") > -1) { 
 						spans[i].innerHTML = pageNumber; 
 					} 
 					//if we find some span element with class totalPages, set a variable which is replaced after rendering of all pages 
 					if ((" " + spans[i].className + " ").replace(/[\n\t]/g, " ").indexOf(" totalPages ") > -1) { 
 						spans[i].innerHTML = '###jsPDFVarTotalPages###'; 
 					} 
 				} 


 				//render footer content 
 				DrillForContent(footer, renderer, elementHandlers); 
 				//set bottom margin to previous height including the footer height 
 				renderer.pdf.margins_doc.bottom += footerHeight; 
 				//important for other plugins (e.g. table) to start rendering at correct position after header 
 				renderer.y = oldPosition; 
 			}; 


 			//check if footer contains totalPages which shoudl be replace at the disoposal of the document 
 			var spans = footer.getElementsByTagName('span'); 
 			for (var i = 0; i < spans.length; ++i) { 
 				if ((" " + spans[i].className + " ").replace(/[\n\t]/g, " ").indexOf(" totalPages ") > -1) { 
 					renderer.pdf.internal.events.subscribe('htmlRenderingFinished', renderer.pdf.putTotalPages.bind(renderer.pdf, '###jsPDFVarTotalPages###'), true); 
 				} 
 			} 


 			//register event to render footer on every new page 
 			renderer.pdf.internal.events.subscribe('addPage', renderFooter, false); 
 			//render footer on first page 
 			renderFooter(); 


 			//prevent footer rendering 
 			SkipNode['FOOTER'] = 1; 
 		} 
 	}; 
 	process = function (pdf, element, x, y, settings, callback) { 
 		if (!element) 
 			return false; 
 		if (typeof element !== "string" && !element.parentNode) 
 			element = '' + element.innerHTML; 
 		if (typeof element === "string") { 
 			element = (function (element) { 
 				var $frame, 
 				$hiddendiv, 
 				framename, 
 				visuallyhidden; 
 				framename = "jsPDFhtmlText" + Date.now().toString() + (Math.random() * 1000).toFixed(0); 
 				visuallyhidden = "position: absolute !important;" + "clip: rect(1px 1px 1px 1px); /* IE6, IE7 */" + "clip: rect(1px, 1px, 1px, 1px);" + "padding:0 !important;" + "border:0 !important;" + "height: 1px !important;" + "width: 1px !important; " + "top:auto;" + "left:-100px;" + "overflow: hidden;"; 
 				$hiddendiv = document.createElement('div'); 
 				$hiddendiv.style.cssText = visuallyhidden; 
 				$hiddendiv.innerHTML = "<iframe style=\"height:1px;width:1px\" name=\"" + framename + "\" />"; 
 				document.body.appendChild($hiddendiv); 
 				$frame = window.frames[framename]; 
 				$frame.document.open(); 
 				$frame.document.writeln(element); 
 				$frame.document.close(); 
 				return $frame.document.body; 
 			})(element.replace(/<\/?script[^>]*?>/gi, '')); 
 		} 
 		var r = new Renderer(pdf, x, y, settings), out; 


 		// 1. load images 
 		// 2. prepare optional footer elements 
 		// 3. render content 
 		loadImgs.call(this, element, r, settings.elementHandlers, function (found_images) { 
 			checkForFooter( element, r, settings.elementHandlers); 
 			DrillForContent(element, r, settings.elementHandlers); 
 			//send event dispose for final taks (e.g. footer totalpage replacement) 
 			r.pdf.internal.events.publish('htmlRenderingFinished'); 
 			out = r.dispose(); 
 			if (typeof callback === 'function') callback(out); 
 			else if (found_images) console.error('jsPDF Warning: rendering issues? provide a callback to fromHTML!'); 
 		}); 
 		return out || {x: r.x, y:r.y}; 
 	}; 
 	Renderer.prototype.init = function () { 
 		this.paragraph = { 
 			text : [], 
 			style : [] 
 		}; 
 		return this.pdf.internal.write("q"); 
 	}; 
 	Renderer.prototype.dispose = function () { 
 		this.pdf.internal.write("Q"); 
 		return { 
 			x : this.x, 
 			y : this.y, 
 			ready:true 
 		}; 
 	}; 


 	//Checks if we have to execute some watcher functions 
 	//e.g. to end text floating around an image 
 	Renderer.prototype.executeWatchFunctions = function(el) { 
 		var ret = false; 
 		var narray = []; 
 		if (this.watchFunctions.length > 0) { 
 			for(var i=0; i< this.watchFunctions.length; ++i) { 
 				if (this.watchFunctions[i](el) === true) { 
 					ret = true; 
 				} else { 
 					narray.push(this.watchFunctions[i]); 
 				} 
 			} 
 			this.watchFunctions = narray; 
 		} 
 		return ret; 
 	}; 


 	Renderer.prototype.splitFragmentsIntoLines = function (fragments, styles) { 
 		var currentLineLength, 
 		defaultFontSize, 
 		ff, 
 		fontMetrics, 
 		fontMetricsCache, 
 		fragment, 
 		fragmentChopped, 
 		fragmentLength, 
 		fragmentSpecificMetrics, 
 		fs, 
 		k, 
 		line, 
 		lines, 
 		maxLineLength, 
 		style; 
 		defaultFontSize = 12; 
 		k = this.pdf.internal.scaleFactor; 
 		fontMetricsCache = {}; 
 		ff = void 0; 
 		fs = void 0; 
 		fontMetrics = void 0; 
 		fragment = void 0; 
 		style = void 0; 
 		fragmentSpecificMetrics = void 0; 
 		fragmentLength = void 0; 
 		fragmentChopped = void 0; 
 		line = []; 
 		lines = [line]; 
 		currentLineLength = 0; 
 		maxLineLength = this.settings.width; 
 		while (fragments.length) { 
 			fragment = fragments.shift(); 
 			style = styles.shift(); 
 			if (fragment) { 
 				ff = style["font-family"]; 
 				fs = style["font-style"]; 
 				fontMetrics = fontMetricsCache[ff + fs]; 
 				if (!fontMetrics) { 
 					fontMetrics = this.pdf.internal.getFont(ff, fs).metadata.Unicode; 
 					fontMetricsCache[ff + fs] = fontMetrics; 
 				} 
 				fragmentSpecificMetrics = { 
 					widths : fontMetrics.widths, 
 					kerning : fontMetrics.kerning, 
 					fontSize : style["font-size"] * defaultFontSize, 
 					textIndent : currentLineLength 
 				}; 
 				fragmentLength = this.pdf.getStringUnitWidth(fragment, fragmentSpecificMetrics) * fragmentSpecificMetrics.fontSize / k; 
 				if (fragment == "\u2028") { 
 					line = []; 
 					lines.push(line); 
 				} else if (currentLineLength + fragmentLength > maxLineLength) { 
 					fragmentChopped = this.pdf.splitTextToSize(fragment, maxLineLength, fragmentSpecificMetrics); 
 					line.push([fragmentChopped.shift(), style]); 
 					while (fragmentChopped.length) { 
 						line = [[fragmentChopped.shift(), style]]; 
 						lines.push(line); 
 					} 
 					currentLineLength = this.pdf.getStringUnitWidth(line[0][0], fragmentSpecificMetrics) * fragmentSpecificMetrics.fontSize / k; 
 				} else { 
 					line.push([fragment, style]); 
 					currentLineLength += fragmentLength; 
 				} 
 			} 
 		} 


 		//if text alignment was set, set margin/indent of each line 
 		if (style['text-align'] !== undefined && (style['text-align'] === 'center' || style['text-align'] === 'right' || style['text-align'] === 'justify')) { 
 			for (var i = 0; i < lines.length; ++i) { 
 				var length = this.pdf.getStringUnitWidth(lines[i][0][0], fragmentSpecificMetrics) * fragmentSpecificMetrics.fontSize / k; 
 				//if there is more than on line we have to clone the style object as all lines hold a reference on this object 
 				if (i > 0) { 
 					lines[i][0][1] = clone(lines[i][0][1]); 
 				} 
 				var space = (maxLineLength - length); 


 				if (style['text-align'] === 'right') { 
 					lines[i][0][1]['margin-left'] = space; 
 					//if alignment is not right, it has to be center so split the space to the left and the right 
 				} else if (style['text-align'] === 'center') { 
 					lines[i][0][1]['margin-left'] = space / 2; 
 					//if justify was set, calculate the word spacing and define in by using the css property 
 				} else if (style['text-align'] === 'justify') { 
 					var countSpaces = lines[i][0][0].split(' ').length - 1; 
 					lines[i][0][1]['word-spacing'] = space / countSpaces; 
 					//ignore the last line in justify mode 
 					if (i === (lines.length - 1)) { 
 						lines[i][0][1]['word-spacing'] = 0; 
 					} 
 				} 
 			} 
 		} 


 		return lines; 
 	}; 
 	Renderer.prototype.RenderTextFragment = function (text, style) { 
 		var defaultFontSize, 
 		font, 
 		maxLineHeight; 


 		maxLineHeight = 0; 
 		defaultFontSize = 12; 


 		if (this.pdf.internal.pageSize.height - this.pdf.margins_doc.bottom < this.y + this.pdf.internal.getFontSize()) { 
 			this.pdf.internal.write("ET", "Q"); 
 			this.pdf.addPage(); 
 			this.y = this.pdf.margins_doc.top; 
 			this.pdf.internal.write("q", "BT 0 g", this.pdf.internal.getCoordinateString(this.x), this.pdf.internal.getVerticalCoordinateString(this.y), style.color, "Td"); 
 			//move cursor by one line on new page 
 			maxLineHeight = Math.max(maxLineHeight, style["line-height"], style["font-size"]); 
 			this.pdf.internal.write(0, (-1 * defaultFontSize * maxLineHeight).toFixed(2), "Td"); 
 		} 


 		font = this.pdf.internal.getFont(style["font-family"], style["font-style"]); 


 		// text color 
 		var pdfTextColor = this.getPdfColor(style["color"]); 
 		if (pdfTextColor !== this.lastTextColor) 
 		{	 
 			this.pdf.internal.write(pdfTextColor);	 
 			this.lastTextColor = pdfTextColor; 
 		} 
 		 
 		//set the word spacing for e.g. justify style 
 		if (style['word-spacing'] !== undefined && style['word-spacing'] > 0) { 
 			this.pdf.internal.write(style['word-spacing'].toFixed(2), "Tw"); 
 		} 


 		this.pdf.internal.write("/" + font.id, (defaultFontSize * style["font-size"]).toFixed(2), "Tf", "(" + this.pdf.internal.pdfEscape(text) + ") Tj"); 


 		 
 		//set the word spacing back to neutral => 0 
 		if (style['word-spacing'] !== undefined) { 
 			this.pdf.internal.write(0, "Tw"); 
 		} 
 	}; 
 	 
 	// Accepts #FFFFFF, rgb(int,int,int), or CSS Color Name 
 	Renderer.prototype.getPdfColor = function(style) { 
 		var textColor; 
 		var r,g,b; 
 		 
 		var rx = /rgb\s*\(\s*(\d+),\s*(\d+),\s*(\d+\s*)\)/; 
 		var m = rx.exec(style); 
 		if (m != null){ 
 			r = parseInt(m[1]); 
 			g = parseInt(m[2]); 
 			b = parseInt(m[3]); 
 		} 
 		else{ 
 			if (style.charAt(0) != '#') { 
 				style = CssColors.colorNameToHex(style); 
 				if (!style) { 
 					style = '#000000'; 
 				} 
 			} 
 			r = style.substring(1, 3); 
 			r = parseInt(r, 16); 
 			g = style.substring(3, 5); 
 			g = parseInt(g, 16); 
 			b = style.substring(5, 7); 
 			b = parseInt(b, 16); 
 		} 
 		 
 		if ((typeof r === 'string') && /^#[0-9A-Fa-f]{6}$/.test(r)) { 
 			var hex = parseInt(r.substr(1), 16); 
 			r = (hex >> 16) & 255; 
 			g = (hex >> 8) & 255; 
 			b = (hex & 255); 
 		} 


 		var f3 = this.f3; 
 		if ((r === 0 && g === 0 && b === 0) || (typeof g === 'undefined')) { 
 			textColor = f3(r / 255) + ' g'; 
 		} else { 
 			textColor = [f3(r / 255), f3(g / 255), f3(b / 255), 'rg'].join(' '); 
 		} 
 		return textColor; 
 	}; 
 	 
 	Renderer.prototype.f3 = function(number) { 
 		return number.toFixed(3); // Ie, %.3f 
 	}, 
 	 
 	 
 	Renderer.prototype.renderParagraph = function (cb) { 
 		var blockstyle, 
 		defaultFontSize, 
 		fontToUnitRatio, 
 		fragments, 
 		i, 
 		l, 
 		line, 
 		lines, 
 		maxLineHeight, 
 		out, 
 		paragraphspacing_after, 
 		paragraphspacing_before, 
 		priorblockstyle, 
 		styles, 
 		fontSize; 
 		fragments = PurgeWhiteSpace(this.paragraph.text); 
 		styles = this.paragraph.style; 
 		blockstyle = this.paragraph.blockstyle; 
 		priorblockstyle = this.paragraph.priorblockstyle || {}; 
 		this.paragraph = { 
 			text : [], 
 			style : [], 
 			blockstyle : {}, 
 			priorblockstyle : blockstyle 
 		}; 
 		if (!fragments.join("").trim()) { 
 			return; 
 		} 
 		lines = this.splitFragmentsIntoLines(fragments, styles); 
 		line = void 0; 
 		maxLineHeight = void 0; 
 		defaultFontSize = 12; 
 		fontToUnitRatio = defaultFontSize / this.pdf.internal.scaleFactor; 
 		this.priorMarginBottom =  this.priorMarginBottom || 0; 
 		paragraphspacing_before = (Math.max((blockstyle["margin-top"] || 0) - this.priorMarginBottom, 0) + (blockstyle["padding-top"] || 0)) * fontToUnitRatio; 
 		paragraphspacing_after = ((blockstyle["margin-bottom"] || 0) + (blockstyle["padding-bottom"] || 0)) * fontToUnitRatio; 
 		this.priorMarginBottom =  blockstyle["margin-bottom"] || 0; 


 		if (blockstyle['page-break-before'] === 'always'){ 
 			this.pdf.addPage(); 
 			this.y = 0; 
 			paragraphspacing_before = ((blockstyle["margin-top"] || 0) + (blockstyle["padding-top"] || 0)) * fontToUnitRatio; 
 		} 
 		 
 		out = this.pdf.internal.write; 
 		i = void 0; 
 		l = void 0; 
 		this.y += paragraphspacing_before; 
 		out("q", "BT 0 g", this.pdf.internal.getCoordinateString(this.x), this.pdf.internal.getVerticalCoordinateString(this.y), "Td"); 


 		//stores the current indent of cursor position 
 		var currentIndent = 0; 


 		while (lines.length) { 
 			line = lines.shift(); 
 			maxLineHeight = 0; 
 			i = 0; 
 			l = line.length; 
 			while (i !== l) { 
 				if (line[i][0].trim()) { 
 					maxLineHeight = Math.max(maxLineHeight, line[i][1]["line-height"], line[i][1]["font-size"]); 
 					fontSize = line[i][1]["font-size"] * 7; 
 				} 
 				i++; 
 			} 
 			//if we have to move the cursor to adapt the indent 
 			var indentMove = 0; 
 			var wantedIndent = 0; 
 			//if a margin was added (by e.g. a text-alignment), move the cursor 
 			if (line[0][1]["margin-left"] !== undefined && line[0][1]["margin-left"] > 0) { 
 				wantedIndent = this.pdf.internal.getCoordinateString(line[0][1]["margin-left"]); 
 				indentMove = wantedIndent - currentIndent; 
 				currentIndent = wantedIndent; 
 			} 
 			var indentMore = (Math.max(blockstyle["margin-left"] || 0, 0)) * fontToUnitRatio; 
 			//move the cursor 
 			out(indentMove + indentMore, (-1 * defaultFontSize * maxLineHeight).toFixed(2), "Td"); 
 			i = 0; 
 			l = line.length; 
 			while (i !== l) { 
 				if (line[i][0]) { 
 					this.RenderTextFragment(line[i][0], line[i][1]); 
 				} 
 				i++; 
 			} 
 			this.y += maxLineHeight * fontToUnitRatio; 


 			//if some watcher function was executed sucessful, so e.g. margin and widths were changed, 
 			//reset line drawing and calculate position and lines again 
 			//e.g. to stop text floating around an image 
 			if (this.executeWatchFunctions(line[0][1]) && lines.length > 0) { 
 				var localFragments = []; 
 				var localStyles = []; 
 				//create fragement array of 
 				lines.forEach(function(localLine) { 
 					var i = 0; 
 					var l = localLine.length; 
 					while (i !== l) { 
 						if (localLine[i][0]) { 
 							localFragments.push(localLine[i][0]+' '); 
 							localStyles.push(localLine[i][1]); 
 						} 
 						++i; 
 					} 
 				}); 
 				//split lines again due to possible coordinate changes 
 				lines = this.splitFragmentsIntoLines(PurgeWhiteSpace(localFragments), localStyles); 
 				//reposition the current cursor 
 				out("ET", "Q"); 
 				out("q", "BT 0 g", this.pdf.internal.getCoordinateString(this.x), this.pdf.internal.getVerticalCoordinateString(this.y), "Td"); 
 			} 


 		} 
 		if (cb && typeof cb === "function") { 
 			cb.call(this, this.x - 9, this.y - fontSize / 2); 
 		} 
 		out("ET", "Q"); 
 		return this.y += paragraphspacing_after; 
 	}; 
 	Renderer.prototype.setBlockBoundary = function (cb) { 
  		return this.renderParagraph(cb); 
  	}; 
  	Renderer.prototype.setBlockStyle = function (css) { 
  		return this.paragraph.blockstyle = css; 
  	}; 
  	Renderer.prototype.addText = function (text, css) { 
  		this.paragraph.text.push(text); 
  		return this.paragraph.style.push(css); 
  	}; 
  	FontNameDB = { 
  		helvetica         : "helvetica", 
  		"sans-serif"      : "helvetica", 
  		"times new roman" : "times", 
  		serif             : "times", 
  		times             : "times", 
  		monospace         : "courier", 
  		courier           : "courier" 
  	}; 
  	FontWeightMap = { 
  		100 : "normal", 
  		200 : "normal", 
  		300 : "normal", 
  		400 : "normal", 
  		500 : "bold", 
  		600 : "bold", 
  		700 : "bold", 
  		800 : "bold", 
  		900 : "bold", 
  		normal  : "normal", 
  		bold    : "bold", 
  		bolder  : "bold", 
  		lighter : "normal" 
  	}; 
  	FontStyleMap = { 
  		normal  : "normal", 
  		italic  : "italic", 
  		oblique : "italic" 
  	}; 
  	TextAlignMap = { 
  		left    : "left", 
  		right   : "right", 
  		center  : "center", 
  		justify : "justify" 
  	}; 
  	FloatMap = { 
  		none : 'none', 
  		right: 'right', 
  		left: 'left' 
  	}; 
  	ClearMap = { 
  	  none : 'none', 
  	  both : 'both' 
  	}; 
  	UnitedNumberMap = { 
  		normal : 1 
  	}; 
  	/** 
  	 * Converts HTML-formatted text into formatted PDF text. 
  	 * 
  	 * Notes: 
  	 * 2012-07-18 
  	 * Plugin relies on having browser, DOM around. The HTML is pushed into dom and traversed. 
  	 * Plugin relies on jQuery for CSS extraction. 
  	 * Targeting HTML output from Markdown templating, which is a very simple 
  	 * markup - div, span, em, strong, p. No br-based paragraph separation supported explicitly (but still may work.) 
  	 * Images, tables are NOT supported. 
  	 * 
  	 * @public 
  	 * @function 
  	 * @param HTML {String or DOM Element} HTML-formatted text, or pointer to DOM element that is to be rendered into PDF. 
  	 * @param x {Number} starting X coordinate in jsPDF instance's declared units. 
  	 * @param y {Number} starting Y coordinate in jsPDF instance's declared units. 
  	 * @param settings {Object} Additional / optional variables controlling parsing, rendering. 
  	 * @returns {Object} jsPDF instance 
  	 */ 
  	jsPDFAPI.fromHTML = function (HTML, x, y, settings, callback, margins) { 
  		"use strict"; 
  

  		this.margins_doc = margins || { 
  			top : 0, 
  			bottom : 0 
  		}; 
  		if (!settings) 
  			settings = {}; 
  		if (!settings.elementHandlers) 
  			settings.elementHandlers = {}; 
  

  		return process(this, HTML, isNaN(x) ? 4 : x, isNaN(y) ? 4 : y, settings, callback); 
  	}; 
  })(jsPDF.API); 


 