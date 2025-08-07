sap.ui.jsview("com.atachi.base.shopfloor.ProcessBMR1QC", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ProcessBMR1QC";
    },
    createContent: function(oController) {
        var QCSamplePanel = [];
        // Array Stores all the PDSSet Object to Store the Data
        var QCSampleSetData = [];
        //Array Stores all the YCR Object 
        var QCYCRSampleSetObjData = [];
        var QCSamplePassCheckbox = new sap.ui.commons.CheckBox({
            text: "Pass",
            change: function() {
                QCSampleFailCheckbox.setChecked(false);
            }
        });
        var QCSampleFailCheckbox = new sap.ui.commons.CheckBox({
            text: "Fail",
            change: function() {
                QCSamplePassCheckbox.setChecked(false);
            }
        });
        var QClayoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '920px',
            columns: 8,
            widths: ['90px', '140px', '90px', '140px', '90px', '140px', '90px', '140px'],
        });
        var QCunitNameLabel = new sap.ui.commons.Label({
            text: "Batch Number"
        });
        var QCSampleARNoLabel = new sap.ui.commons.Label({
            text: "A.R.No"
        });
        var QCSampleMfgDateLabel = new sap.ui.commons.Label({
            text: "Mfg.Date"
        });
        var QCSampleDateLabel = new sap.ui.commons.Label({
            text: "Sampled.Date"
        });
        var QCSampleExpDateLabel = new sap.ui.commons.Label({
            text: "Exp.Date"
        });
        var QCSampleQtyLabel = new sap.ui.commons.Label({
            text: "Sample Qty"
        });
        var QCSampleBatchSizeLabel = new sap.ui.commons.Label({
            text: "Batch Size"
        });
        var QCSampleQtyReleasedLabel = new sap.ui.commons.Label({
            text: "Qty.Released"
        });
        var QCSampleDateReceiptLabel = new sap.ui.commons.Label({
            text: "Date of Receipt"
        });
        var QCSampleCompletionLabel = new sap.ui.commons.Label({
            text: "Completion Date"
        });
        var PrintBatch = new sap.ui.commons.Button({
            text: "Print",
            enabled: false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var SetdataNo = 0;
                var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                winprint = window.open("about:blank");
                winprint.document.write("<html>");
                winprint.document.write("<head><style>Caption {text-align: left;}" + "tr,td{font-family:Arial;font-size:16px;},h3,p{font-family:Arial;font-size:16px;}</style>");
                winprint.document.write("</head>");
                winprint.document.write("<body>");
                winprint.document.write('<center><h2 style="font-family:Arial;">Process Set Quality Report</h2></center>');
                winprint.document.write("<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'><h3>Batch Number </td><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCBatchNumbertextTF.getValue() + "<h3></td></tr></table><br>");
                //Batch Manufacturing Record
                printTempData = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>QUALITY BATCH MANUFACTURING RECORD</h4><tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>BATCH NUMBER:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCBatchNumbertextTF.getValue() + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>A.R.NO:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCARNoextTF.getValue() + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Date Of Mfg.:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + new Date(QCMfgDate.getValue()) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> Date Of Sampling:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + new Date(QCSampledDate.getValue()) + " </td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Date Of Expiry::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + new Date(QCSampledExpDate.getValue()) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Sample Quantity::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCSampledQty.getValue() + " </td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Batch Size:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCSampleBatchSize.getValue() + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Quality Released:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCSampleQtyReleased.getValue() + "</td></tr>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Date Of Receipt:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + new Date(QCSampledDateReceipt.getValue()) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Date Of Complete:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + new Date(QCCompletionDate.getValue()) + "</td></tr>" + "</table><br>";
                winprint.document.write(printTempData);
                //PDS Set Print
                if (QCSampleSetData.length > 0) {
                    for (var data = 0; data < QCSampleSetData.length; data++) {
                        var printPDSTableData = "";
                        SetdataNo = data + 1
                        printPDSTemptable = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>" + "SET NO::" + SetdataNo + " " + "</h4><tr>";
                        winprint.document.write(printPDSTemptable);
                        for (var headrs = 0; headrs < QCSampleSetData[data].Headers.length; headrs++) {
                            winprint.document.write(QCSampleSetData[data].Headers[headrs].getText());
                        }
                        winprint.document.write("");
                        for (var SetItems = 0; SetItems < QCSampleSetData[data].PDSSetItems.length; SetItems++) {
                            printPDSTableData += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCSampleSetData[data].PDSSetItems[SetItems].AttributeNameLabel.getText() + " </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCSampleSetData[data].PDSSetItems[SetItems].AttributeTypeField.getValue() + "</td></tr>"
                        }
                        printPDSTableData += '</table><br>';
                        winprint.document.write(printPDSTableData);
                    }
                }
                //YCR Set Print
                if (QCYCRSampleSetObjData.length > 0) {
                    for (var YCRdata = 0; YCRdata < QCYCRSampleSetObjData.length; YCRdata++) {
                        var printYCRTableData = "";
                        SetdataNo = SetdataNo + 1
                        printYCRTemptable = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>" + "SET NO::" + SetdataNo + " " + "</h4><tr>";
                        winprint.document.write(printYCRTemptable);
                        for (var SetItems = 0; SetItems < QCYCRSampleSetObjData[YCRdata].YCRSetItems.length; SetItems++) {
                            printYCRTableData += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCYCRSampleSetObjData[YCRdata].YCRSetItems[SetItems].AttributeNameLabel.getText() + "" + QCYCRSampleSetObjData[YCRdata].YCRSetItems[SetItems].AttributeNameFormulaLabel.getText() + " </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCYCRSampleSetObjData[YCRdata].YCRSetItems[SetItems].AttributeNameTextField.getValue() + "</td></tr>"
                        }
                        printYCRTableData += '</table><br>';
                        winprint.document.write(printYCRTableData);
                    }
                }
                winprint.document.write('</body>');
                winprint.document.write("</html>");
                winprint.window.stop();
                refreshdata();
                PrintBatch.setEnabled(false);
                SaveQCPDSButton.setEnabled(true);
            }
        });
        var QCBatchNumbertextTF = new sap.ui.commons.TextField({});
        var QCARNoextTF = new sap.ui.commons.TextField();
        var QCMfgDate = new sap.ui.commons.DatePicker({
            change: function(oControlEvent) {
                if (oControlEvent.getParameter("invalidValue")) {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Manufacturing Date", "Select Valid Date")
                    QCMfgDate.setValue("");
                } else {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                }
                var currentMfgdate = new Date(QCMfgDate.getValue()).getTime();
                var expdate = new Date(QCSampledExpDate.getValue()).getTime();
                if (currentMfgdate > expdate) {
                    mbox("ERROR", "ManufacturingDate", "Manufacturing date beyond the Expiry Date")
                    QCMfgDate.setValue("");
                }
                console.log('currentMfgdate', currentMfgdate)
            }
        });
        var QCSampledDate = new sap.ui.commons.DatePicker({
            change: function(oControlEvent) {
                if (oControlEvent.getParameter("invalidValue")) {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Sample Date", "Select Valid Date")
                    QCSampledDate.setValue("");
                } else {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                }
                var Sampledate = new Date(QCSampledDate.getValue()).getTime();
                var currentMfgdate = new Date(QCMfgDate.getValue()).getTime();
                if (QCMfgDate.getValue() == "" || QCMfgDate.getValue() == null) {
                    mbox("ERROR", "Information", "Select the Manufacturing Date First");
                    QCSampledDate.setValue("");
                } else if (Sampledate < currentMfgdate) {
                    mbox("ERROR", "Sample Date", "Sample date less than the Manufacturing Date")
                    QCSampledDate.setValue("");
                }
            }
        });
        var QCSampledExpDate = new sap.ui.commons.DatePicker({
            change: function(oControlEvent) {
                if (oControlEvent.getParameter("invalidValue")) {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Sample Expiry Date", "Select Valid Date")
                    QCSampledExpDate.setValue("");
                } else {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                }
                var expdate = new Date(QCSampledExpDate.getValue()).getTime();
                var currentMfgdate = new Date(QCMfgDate.getValue()).getTime();
                console.log('currentMfgdate', currentMfgdate);
                console.log('expdate', expdate);
                if (QCMfgDate.getValue() == "" || QCMfgDate.getValue() == null) {
                    mbox("ERROR", "Information", "Select the Manufacturing Date First");
                    QCSampledExpDate.setValue("");
                } else if (expdate < currentMfgdate) {
                    mbox("ERROR", "ManufacturingDate", "Expiry date less than the Manufacturing Date")
                    QCSampledExpDate.setValue("");
                }
            }
        });
        var QCSampledDateReceipt = new sap.ui.commons.DatePicker({
            change: function(oControlEvent) {
                if (oControlEvent.getParameter("invalidValue")) {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Sample Receipt Date", "Select Valid Date")
                    QCSampledDateReceipt.setValue("");
                } else {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                }
                var Receiptdate = new Date(QCSampledDateReceipt.getValue()).getTime();
                var currentdate = new Date().getTime();
                if (QCMfgDate.getValue() == "" || QCMfgDate.getValue() == null) {
                    mbox("ERROR", "Information", "Select the Manufacturing Date First");
                    QCSampledDateReceipt.setValue("");
                } else if (Receiptdate < currentdate) {
                    mbox("ERROR", "Sample Receipt Date", "Sample Receipt date less than the Current Date")
                    QCSampledDateReceipt.setValue("");
                }
            }
        });
        var QCCompletionDate = new sap.ui.commons.DatePicker({
            change: function(oControlEvent) {
                if (oControlEvent.getParameter("invalidValue")) {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Sample Completion Date", "Select Valid Date")
                    QCCompletionDate.setValue("");
                } else {
                    oControlEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                }
                var Completiondate = new Date(QCCompletionDate.getValue()).getTime();
                var currentdate = new Date().getTime();
                if (QCMfgDate.getValue() == "" || QCMfgDate.getValue() == null) {
                    mbox("ERROR", "Information", "Select the Manufacturing Date First");
                    QCCompletionDate.setValue("");
                } else if (Completiondate < currentdate) {
                    mbox("ERROR", "Sample Completion Date", "Sample Completion date less than the Current Date")
                    QCCompletionDate.setValue("");
                }
            }
        });
        var QCSampledQty = new sap.ui.commons.TextField({
            change: function(oControlEvent) {
                if (!QCSampledQty.getValue().trim().match(ValidationRegex.ATA_210_FLOAT)) {
                    mbox("ERROR", "Sample Qty", ValidationMessages.ATA_0024_FLOAT);
                    QCSampledQty.setValue("")
                }
            }
        });
        var QCSampleBatchSize = new sap.ui.commons.TextField({
            change: function(oControlEvent) {
                if (!QCSampleBatchSize.getValue().trim().match(ValidationRegex.ATA_210_FLOAT)) {
                    mbox("ERROR", "Sample Batch Size", ValidationMessages.ATA_0024_FLOAT);
                    QCSampleBatchSize.setValue("")
                }
            }
        });
        var QCSampleQtyReleased = new sap.ui.commons.TextField({
            change: function(oControlEvent) {
                if (!QCSampleQtyReleased.getValue().trim().match(ValidationRegex.ATA_210_FLOAT)) {
                    mbox("ERROR", "Sampled Release Qty", ValidationMessages.ATA_0024_FLOAT);
                    QCSampleQtyReleased.setValue("")
                }
            }
        });
        var SaveQCPDSButton = new sap.ui.commons.Button({
            text: "Save",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                console.log('QCBatchNumbertextTF', QCBatchNumbertextTF)
                if (QCBatchNumbertextTF.getValue() == "" || QCBatchNumbertextTF.getValue() == null) mbox("ERROR", "Information", "Enter the Batch Number")
                else if (QCARNoextTF.getValue() == "" || QCARNoextTF.getValue() == null) mbox("ERROR", "Information", "Enter the AR Number")
                else if (QCMfgDate.getValue() == "" || QCMfgDate.getValue() == null) mbox("ERROR", "Information", "Select the Manufacturing Date")
                else if (QCSampledDate.getValue() == "" || QCSampledDate.getValue() == null) mbox("ERROR", "Information", "Select the Sample Date")
                else if (QCSampledExpDate.getValue() == "" || QCSampledExpDate.getValue() == null) mbox("ERROR", "Information", "Select the Sample Expiry Date")
                else if (QCSampledQty.getValue() == "" || QCSampledQty.getValue() == null) mbox("ERROR", "Information", "Enter the Sample Qty")
                else if (QCSampleBatchSize.getValue() == "" || QCSampleBatchSize.getValue() == null) mbox("ERROR", "Information", "Enter the Batch Size")
                else if (QCSampleQtyReleased.getValue() == "" || QCSampleQtyReleased.getValue() == null) mbox("ERROR", "Information", "Enter the Sample Release Qty")
                else if (QCSampledDateReceipt.getValue() == "" || QCSampledDateReceipt.getValue() == null) mbox("ERROR", "Information", "Enter the Sample Receipt Date")
                else if (QCCompletionDate.getValue() == "" || QCCompletionDate.getValue() == null) mbox("ERROR", "Information", "Enter the Completion Date")
                else if (parseFloat(QCSampledQty.getValue()) > parseFloat(QCSampleBatchSize.getValue())) {
                    console.log(parseFloat(QCSampledQty.getValue()));
                    console.log(parseFloat(QCSampleBatchSize.getValue()));
                    mbox("ERROR", "Information", "Sample Qty need to less/Equal to the Batch Qty")
                    QCSampledQty.setValue("");
                } else if (parseFloat(QCSampleQtyReleased.getValue()) > parseFloat(QCSampledQty.getValue())) {
                    mbox("ERROR", "Information", "Sample Qty Released need to less/Equal the Sampled Qty")
                    QCSampleQtyReleased.setValue("");
                } else if (parseFloat(QCSampleQtyReleased.getValue()) > parseFloat(QCSampleBatchSize.getValue())) {
                    mbox("ERROR", "Information", "Sample Qty Released need to less/Equal the Batch Qty")
                    QCSampleQtyReleased.setValue("");
                } else if (!QCSamplePassCheckbox.getChecked() && !QCSampleFailCheckbox.getChecked()) {
                    mbox("ERROR", "Information", "Select the Quality Results Pass/Fail Checkbox")
                } else {
                    savePDSYCRQCSampleData()
                    PrintBatch.setEnabled(true);
                    SaveQCPDSButton.setEnabled(false);
                }
            }
        });
        console.log('Screen BMR1QC.view');
        try {
            var serverResponseTV = new sap.ui.commons.TextView({
                tooltip: "Results"
            });
            var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(11);
            serverResponseMLC.addContent(serverResponseTV);
            QClayoutUnit.createRow(serverResponseMLC);

            function getQCPDSdata() {
                //SHOPFLOOR_OPERATION_NAME = "OperationQCTesting"
                var bmrRequest = {};
                var PDSOperationdataObject = null;
                var PDSOperationdataarray = [];
                bmrRequest.EntityName = "BmrItemQC";
                bmrRequest.Condition = [{
                    ColumnName: "OperationName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                bmrRequest.schemaName = schemaPackName;
                bmrRequest.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bmrRequest),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(PDSdata) {
                        if (PDSdata.length > 0) {
                            PDSOperationdataObject = PDSdata[0];
                            if (PDSOperationdataObject != null) {} else {
                                //mbox("INFO", "BMR Configuration Not Available", "Configure BMR Items in Designer Tab");
                            }
                        }
                    }
                });
                if (PDSOperationdataObject != null) {
                    // Initialize the Array
                    QCSampleSetData = [];
                    if (PDSOperationdataObject.PDS1 != null && PDSOperationdataObject.PDS1 != "") PDSOperationdataarray.push(PDSOperationdataObject.PDS1)
                    if (PDSOperationdataObject.PDS2 != null && PDSOperationdataObject.PDS2 != "") PDSOperationdataarray.push(PDSOperationdataObject.PDS2)
                    if (PDSOperationdataObject.PDS3 != null && PDSOperationdataObject.PDS3 != "") PDSOperationdataarray.push(PDSOperationdataObject.PDS3)
                    for (var PDSdataloop = 0; PDSdataloop < PDSOperationdataarray.length; PDSdataloop++) {
                        var QCPDSdataMap = [];
                        var viewQCPDSdata = {};
                        viewQCPDSdata.EntityName = "ProcessDataSetQCAttribute";
                        viewQCPDSdata.Condition = [{
                            ColumnName: "PdsName",
                            Value: PDSOperationdataarray[PDSdataloop]
                        }];
                        viewQCPDSdata.OrderBy = [{
                            ColumnName: "PDSSet",
                            Desc: false
                        }];
                        viewQCPDSdata.schemaName = schemaPackName;
                        viewQCPDSdata.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewQCPDSdata),
                            dataType: "json",
                            async: false,
                            beforeSend: function(QCPDSdata) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(QCPDSdata) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(QCPDSdata) {
                                QCPDSSetArray = [];
                                if (QCPDSdata != null && QCPDSdata.length > 0) {
                                    var tmpSet = QCPDSdata[0].PDSSet;
                                    var QCpdsObject = {};
                                    var QCpdsItemArr = [];
                                    var PDSpanelheaders = new sap.ui.commons.Panel({
                                        text: "PDS-" + PDSOperationdataarray[PDSdataloop],
                                        width: "100%"
                                    });
                                    var PDSpanellayoutUnit = new sap.ui.commons.layout.MatrixLayout({
                                        layoutFixed: true,
                                        width: '740px',
                                        columns: 1,
                                        widths: ['740px'],
                                    });
                                    for (var indexSet = 0; indexSet < QCPDSdata.length; indexSet++) {
                                        if (tmpSet == QCPDSdata[indexSet].PDSSet) {
                                            if (QCPDSdata[indexSet].IsHeaderText !== 'True') {
                                                QCpdsItemArr[QCpdsItemArr.length] = QCPDSdata[indexSet];
                                            } else {
                                                QCpdsObject.HeaderObject = QCPDSdata[indexSet].AttributeName;
                                            }
                                        } else {
                                            QCpdsObject.Items = QCpdsItemArr;
                                            QCPDSSetArray[QCPDSSetArray.length] = QCpdsObject;
                                            QCpdsObject = {};
                                            QCpdsItemArr = [];
                                            if (QCPDSdata[indexSet].IsHeaderText !== 'True') {
                                                QCpdsItemArr[QCpdsItemArr.length] = QCPDSdata[indexSet];
                                            } else {
                                                QCpdsObject.HeaderObject = QCPDSdata[indexSet].AttributeName;
                                            }
                                            tmpSet = QCPDSdata[indexSet].PDSSet;
                                        }
                                    }
                                    QCpdsObject.Items = QCpdsItemArr;
                                    QCPDSSetArray[QCPDSSetArray.length] = QCpdsObject;
                                    console.log("All PDS Items gropedBy Set=", QCPDSSetArray);

                                    function setPlaceHolders(textField, currentObj) {
                                        var str = "";
                                        if (currentObj.AttributeType == "Integer") str = "Integer[" + currentObj.LowerLimit + " - " + currentObj.UpperLimit + "]";
                                        else if (currentObj.AttributeType == "String") var str = "String( " + currentObj.Length + " )";
                                        textField.setPlaceholder(str);
                                    }
                                    tempSetName = QCPDSSetArray[0].Items[0].PDSSet;
                                    for (var rootIndex = 0; rootIndex < QCPDSSetArray.length; rootIndex++) {
                                        flagvalue = false;
                                        var QCSampleSetDataJSON = {};
                                        var QCHeadersObject = [];
                                        var QCPDSSetItemsObjects = [];
                                        var pdsItemLayout = new sap.ui.commons.layout.MatrixLayout({
                                            width: '740px',
                                            columns: 4,
                                            widths: ['160px', '160px', '160px', '160px']
                                        });
                                        var setName = "";
                                        var modifiedPDS = QCPDSSetArray[rootIndex].Items;
                                        QCSampleSetDataJSON.Headers = QCHeadersObject;
                                        if (QCPDSSetArray[rootIndex].HeaderObject) {
                                            var tvHeader = new sap.ui.commons.TextView({
                                                design: sap.ui.commons.TextViewDesign.H5
                                            });
                                            QCHeadersObject[QCHeadersObject.length] = tvHeader;
                                            QCSampleSetDataJSON.Headers = QCHeadersObject;
                                            tvHeader.setText(QCPDSSetArray[rootIndex].HeaderObject);
                                            var pdsItemQCPDSdataMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                            pdsItemQCPDSdataMLC.setColSpan(4);
                                            pdsItemQCPDSdataMLC.addContent(tvHeader);
                                            pdsItemLayout.createRow(pdsItemQCPDSdataMLC);
                                            console.log("Header added ", QCPDSSetArray[rootIndex].HeaderObject);
                                        }
                                        QCPDSdataMap[setName] = rootIndex;
                                        for (var index = 0; index < modifiedPDS.length; index++) {
                                            setName = modifiedPDS[index].PDSSet;
                                            QCSampleSetDataJSON.PDSSetName = setName;
                                            QCPDSdataMap[setName] = rootIndex;
                                            if (modifiedPDS[index].AttributeName != undefined && modifiedPDS[index].AttributeName != "") {
                                                var QCSamplePDSObjJSON = {};
                                                var label = new sap.ui.commons.Label().setText(modifiedPDS[index].AttributeName);
                                                var textTF1 = null;
                                                QCSamplePDSObjJSON.AttributeNameLabel = label;
                                                var attrNameString = modifiedPDS[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 100);
                                                attrNameString = attrNameString + modifiedPDS[index].PDSSet + "i";
                                                //var textTF1 = sap.ui.getCore().byId(attrNameString);
                                                var textTF1 = null;
                                                if (textTF1 == undefined || textTF1 == null) {
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF1 = new sap.ui.commons.DatePicker({
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        textTF1 = new sap.ui.commons.TextField();
                                                        setPlaceHolders(textTF1, modifiedPDS[index]);
                                                    }
                                                } else {
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF1 = new sap.ui.commons.DatePicker({
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        textTF1 = new sap.ui.commons.TextField();
                                                        setPlaceHolders(textTF1, modifiedPDS[index]);
                                                    }
                                                }
                                                QCSamplePDSObjJSON.AttributeTypeField = textTF1;
                                                QCPDSSetItemsObjects[QCPDSSetItemsObjects.length] = QCSamplePDSObjJSON;
                                                var lableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                                lableMLC.setColSpan(3);
                                                lableMLC.setHAlign(sap.ui.commons.layout.HAlign.Right);
                                                lableMLC.addContent(label);
                                                for (var k = 0; k < QCPDSdata.length; k++) {
                                                    if (modifiedPDS[index].AttributeName == QCPDSdata[k].Key && setName == QCPDSdata[k].SetName && modifiedPDS[index].PdsName == QCPDSdata[k].PdsName) {
                                                        textTF1.setValue(QCPDSdatavalue[k].Value);
                                                        if (tempSetName == setName && QCPDSdatavalue[k].Value != null && QCPDSdatavalue[k].Value != "") {
                                                            console.log("Flag", flagvalue);
                                                            flagvalue = true;
                                                        } else tempSetName = setName;
                                                    }
                                                }
                                                pdsItemLayout.createRow(lableMLC, textTF1);
                                                console.log("PDS Item add ", attrNameString);
                                            }
                                        }
                                        QCSampleSetDataJSON.PDSSetItems = QCPDSSetItemsObjects;
                                        QCSampleSetData[QCSampleSetData.length] = QCSampleSetDataJSON;
                                        var serverResponseTV = sap.ui.getCore().byId("PDS1" + setName);
                                        if (serverResponseTV == undefined) serverResponseTV = new sap.ui.commons.TextView({
                                            design: sap.ui.commons.TextViewDesign.H5
                                        });
                                        serverResponseTV.setText("");
                                        var serverResponseTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        serverResponseTVMLC.setColSpan(7);
                                        serverResponseTVMLC.addContent(serverResponseTV);
                                        pdsItemLayout.createRow(serverResponseTVMLC);
                                        console.log('Panel[Panel.length]', QCSamplePanel.length)
                                        var PdsPanel = new sap.ui.commons.Panel();
                                        PdsPanel.setText(setName);
                                        PdsPanel.addContent(pdsItemLayout);
                                        var pdsItemMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        pdsItemMLC.setColSpan(7);
                                        pdsItemMLC.addContent(PdsPanel);
                                        PDSpanellayoutUnit.createRow(pdsItemMLC);
                                        PDSpanelheaders.addContent(PDSpanellayoutUnit);
                                        console.log('paneldata', QCSamplePanel)
                                        console.log('QCSampleSetDataJSON', QCSampleSetDataJSON)
                                        console.log('QCSampleSetDataObj', QCSampleSetData)
                                    }
                                    var PDSpanelheadersMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                    PDSpanelheadersMLC.setColSpan(7);
                                    PDSpanelheadersMLC.addContent(PDSpanelheaders);
                                    QClayoutUnit.createRow(PDSpanelheadersMLC);
                                } else {}
                            }
                        });
                    }
                }
            }

            function getYCRQCData() {
                //SHOPFLOOR_OPERATION_NAME = "OperationQCTesting"
                var YCROperationdataObject = null;
                var YCROperationdataarray = [];
                var YCRRequest = {};
                YCRRequest.EntityName = "BmrItemQC";
                YCRRequest.Condition = [{
                    ColumnName: "OperationName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                YCRRequest.schemaName = schemaPackName;
                YCRRequest.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(YCRRequest),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(YCRdata) {
                        if (YCRdata.length > 0) {
                            YCROperationdataObject = YCRdata[0];
                        }
                    }
                });
                if (YCROperationdataObject != null) {
                    // Initialize the Array
                    QCYCRSampleSetObjData = [];
                    if (YCROperationdataObject.YCR1 != null && YCROperationdataObject.YCR1 != "") YCROperationdataarray.push(YCROperationdataObject.YCR1)
                    if (YCROperationdataObject.YCR2 != null && YCROperationdataObject.YCR2 != "") YCROperationdataarray.push(YCROperationdataObject.YCR2)
                    if (YCROperationdataObject.YCR3 != null && YCROperationdataObject.YCR3 != "") YCROperationdataarray.push(YCROperationdataObject.YCR3)
                    for (var YCRdataset = 0; YCRdataset < YCROperationdataarray.length; YCRdataset++) {
                        var allFormula = [];
                        var valueMap = {};
                        var QCYCRdataMap = [];
                        var viewQCYCRdata = {};
                        viewQCYCRdata.EntityName = "YCRQCAttribute";
                        var YCRdatasetname = YCROperationdataarray[YCRdataset]
                        viewQCYCRdata.Condition = [{
                            ColumnName: "YcrName",
                            Value: YCRdatasetname
                        }];
                        viewQCYCRdata.OrderBy = [{
                            ColumnName: "YCRSet",
                            Desc: false
                        }];
                        viewQCYCRdata.schemaName = schemaPackName;
                        viewQCYCRdata.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewQCYCRdata),
                            dataType: "json",
                            async: false,
                            beforeSend: function(QCPDSdata) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(QCPDSdata) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                var YCRpanelheaders = new sap.ui.commons.Panel({
                                    text: "YCR-" + YCROperationdataarray[YCRdataset],
                                    width: "100%"
                                });
                                var YCRpanellayoutUnit = new sap.ui.commons.layout.MatrixLayout({
                                    layoutFixed: true,
                                    width: '740px',
                                    columns: 1,
                                    widths: ['740px'],
                                });
                                YCRSetArray = [];
                                if (data != null && data.length > 0) {
                                    var tmpSet = data[0].YCRSet;
                                    var pdsObject = {};
                                    var pdsItemArr = [];
                                    for (var indexSet = 0; indexSet < data.length; indexSet++) {
                                        if (tmpSet == data[indexSet].YCRSet) {
                                            pdsItemArr[pdsItemArr.length] = data[indexSet];
                                        } else {
                                            pdsObject.Items = pdsItemArr;
                                            YCRSetArray[YCRSetArray.length] = pdsObject;
                                            pdsObject = {};
                                            pdsItemArr = [];
                                            pdsItemArr[pdsItemArr.length] = data[indexSet];
                                            tmpSet = data[indexSet].YCRSet;
                                        }
                                    }
                                    pdsObject.Items = pdsItemArr;
                                    YCRSetArray[YCRSetArray.length] = pdsObject;
                                    console.log("All PDS Items gropedBy Set=", YCRSetArray);

                                    function setPlaceHolders(textField, currentObj) {
                                        var str = "";
                                        if (currentObj.AttributeType == "Integer") str = "Integer[" + currentObj.LowerLimit + " - " + currentObj.UpperLimit + "]";
                                        else if (currentObj.AttributeType == "String") var str = "String( " + currentObj.Length + " )";
                                        textField.setPlaceholder(str);
                                    }
                                    var flagvalue = false;
                                    var tempSetName = YCRSetArray[0].Items[0].YCRSet;
                                    for (var rootIndex = 0; rootIndex < YCRSetArray.length; rootIndex++) {
                                        var pdsItemLayout = new sap.ui.commons.layout.MatrixLayout({
                                            width: '740px',
                                            columns: 4,
                                            widths: ['160px', '160px', '160px', '160px']
                                        });
                                        var setName = "";
                                        var modifiedPDS = YCRSetArray[rootIndex].Items;
                                        var YCRSampleObjJSON = {};
                                        var QCYCRSetItemsObjects = [];
                                        console.log("modifiedPDS", modifiedPDS);
                                        QCYCRdataMap[setName] = rootIndex;
                                        for (var index = 0; index < modifiedPDS.length; index++) {
                                            var QCSampleYCRSetItemsJSON = {};
                                            setName = modifiedPDS[index].YCRSet;
                                            YCRSampleObjJSON.YCRSetName = setName;
                                            QCYCRdataMap[setName] = rootIndex;
                                            console.log("setName", setName);
                                            console.log("rootIndex", rootIndex);
                                            console.log("rootIndex", modifiedPDS[index].AttributeName);
                                            if (modifiedPDS[index].AttributeName != undefined && modifiedPDS[index].AttributeName != "") {
                                                var label = new sap.ui.commons.Label().setText(modifiedPDS[index].AttributeName);
                                                var formulaLable = new sap.ui.commons.Label().setText(modifiedPDS[index].Formula);
                                                var textTF = null;
                                                QCSampleYCRSetItemsJSON.AttributeNameLabel = label;
                                                QCSampleYCRSetItemsJSON.AttributeNameFormulaLabel = formulaLable;
                                                var attrNameString = modifiedPDS[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 100);
                                                attrNameString = attrNameString + modifiedPDS[index].YCRSet + "i" + "YCR";
                                                var textTF = sap.ui.getCore().byId(attrNameString);
                                                if (textTF == undefined || textTF == null) {
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF = new sap.ui.commons.DatePicker(attrNameString, {
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        if (modifiedPDS[index].IsCalculatedValue == "True") {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                editable: false,
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                }
                                                            });
                                                            var cureentAlpha = attrNameString.substring(0, 1);
                                                            var jsonObj = {
                                                                Alpha: cureentAlpha,
                                                                Formula: modifiedPDS[index].Formula,
                                                                id: attrNameString
                                                            };
                                                            allFormula[allFormula.length] = jsonObj;
                                                        } else {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                    for (var fIndex = 0; allFormula.length > fIndex; fIndex++) {
                                                                        var formulaString = allFormula[fIndex].Formula;
                                                                        var tempFormla = formulaString;
                                                                        for (var key in valueMap) {
                                                                            console.log("Before Replaced Value" + tempFormla);
                                                                            tempFormla = tempFormla.split(key).join(valueMap[key]);
                                                                            console.log("Replaced Formula" + tempFormla);
                                                                            var textNewTF = sap.ui.getCore().byId(allFormula[fIndex].id);
                                                                            try {
                                                                                var calValue = eval(tempFormla);
                                                                                console.log("Replaced Value" + calValue);
                                                                                textNewTF.setValue(parseFloat(calValue).toFixed(2));
                                                                                textNewTF.fireChange();
                                                                            } catch (e) {
                                                                                textNewTF.setValue("");
                                                                                console.log("ERROR:" + e.message);
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            });
                                                        }
                                                        setPlaceHolders(textTF, modifiedPDS[index]);
                                                    }
                                                } else {
                                                    textTF.destroy();
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF = new sap.ui.commons.DatePicker(attrNameString, {
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        if (modifiedPDS[index].IsCalculatedValue == "True") {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                editable: false,
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                }
                                                            });
                                                            var cureentAlpha = attrNameString.substring(0, 1);
                                                            var jsonObj = {
                                                                Alpha: cureentAlpha,
                                                                Formula: modifiedPDS[index].Formula,
                                                                id: attrNameString
                                                            };
                                                            allFormula[allFormula.length] = jsonObj;
                                                        } else {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                    for (var fIndex = 0; allFormula.length > fIndex; fIndex++) {
                                                                        var formulaString = allFormula[fIndex].Formula;
                                                                        var tempFormla = formulaString;
                                                                        for (var key in valueMap) {
                                                                            console.log("Before Replaced Value" + tempFormla);
                                                                            tempFormla = tempFormla.split(key).join(valueMap[key]);
                                                                            console.log("Replaced Value" + tempFormla);
                                                                            var textNewTF = sap.ui.getCore().byId(allFormula[fIndex].id);
                                                                            try {
                                                                                var calValue = eval(tempFormla);
                                                                                console.log("Replaced Value" + calValue);
                                                                                textNewTF.setValue(parseFloat(calValue).toFixed(2));
                                                                                textNewTF.fireChange();
                                                                            } catch (e) {
                                                                                textNewTF.setValue("");
                                                                                console.log("ERROR:" + e.message);
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            });
                                                        }
                                                        setPlaceHolders(textTF, modifiedPDS[index]);
                                                    }
                                                }
                                                QCSampleYCRSetItemsJSON.AttributeNameTextField = textTF;
                                                QCYCRSetItemsObjects[QCYCRSetItemsObjects.length] = QCSampleYCRSetItemsJSON;
                                                var lableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                                lableMLC.setColSpan(2);
                                                lableMLC.setHAlign(sap.ui.commons.layout.HAlign.Right);
                                                lableMLC.addContent(label);
                                                console.log("rootIndex", modifiedPDS[index].AttributeName);
                                                for (var k = 0; k < data.length; k++) {
                                                    if (modifiedPDS[index].AttributeName == data[k].Key && setName == data[k].SetName) {
                                                        textTF.setValue(data[k].Value);
                                                    }
                                                }
                                                pdsItemLayout.createRow(lableMLC, formulaLable, textTF);
                                            }
                                        }
                                        YCRSampleObjJSON.YCRSetItems = QCYCRSetItemsObjects;
                                        var serverResponseTV1 = sap.ui.getCore().byId("TV1" + setName);
                                        if (serverResponseTV1 == undefined) serverResponseTV1 = new sap.ui.commons.TextView({
                                            design: sap.ui.commons.TextViewDesign.H5
                                        });
                                        serverResponseTV1.setText("");
                                        var serverResponseTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        serverResponseTVMLC.setColSpan(7);
                                        serverResponseTVMLC.addContent(serverResponseTV1);
                                        pdsItemLayout.createRow(serverResponseTVMLC);
                                        var panel = new sap.ui.commons.Panel({
                                            width: "100%",
                                            columns: 1
                                        });
                                        panel.setText(setName);
                                        panel.addContent(pdsItemLayout);
                                        var pdsItemMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        pdsItemMLC.setColSpan(7);
                                        pdsItemMLC.addContent(panel);
                                        YCRpanellayoutUnit.createRow(pdsItemMLC);
                                        QCYCRSampleSetObjData[QCYCRSampleSetObjData.length] = YCRSampleObjJSON;
                                        console.log('QCYCRSampleSetObjData', QCYCRSampleSetObjData)
                                    }
                                    YCRpanelheaders.addContent(YCRpanellayoutUnit);
                                    var YCRpanelheadersMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                    YCRpanelheadersMLC.setColSpan(7);
                                    YCRpanelheadersMLC.addContent(YCRpanelheaders);
                                    QClayoutUnit.createRow(YCRpanelheadersMLC);
                                } else {}
                            }
                        });
                    }
                }
            }

            function savePDSYCRQCSampleData() {
                var ProcessQualityHeadersData = {}
                var ProcessQualityJSONEntity = {};
                var QCSamplePostMappingdata = [];
                var QCYCRSamplePostMappingdata = [];
                if (QCSamplePassCheckbox.getChecked()) ProcessQualityHeadersData.Status = "Pass"
                else ProcessQualityHeadersData.Status = "Fail"
                ProcessQualityHeadersData.BatchNumber = QCBatchNumbertextTF.getValue();
                ProcessQualityHeadersData.ARNo = QCARNoextTF.getValue();
                ProcessQualityHeadersData.Mfgdate = new Date(QCMfgDate.getValue());
                ProcessQualityHeadersData.Sampleddate = new Date(QCSampledDate.getValue());
                ProcessQualityHeadersData.Expirydate = new Date(QCSampledExpDate.getValue());
                ProcessQualityHeadersData.SampleQuantity = QCSampledQty.getValue();
                ProcessQualityHeadersData.BatchSize = QCSampleBatchSize.getValue();
                ProcessQualityHeadersData.QtyReleased = QCSampleQtyReleased.getValue();
                ProcessQualityHeadersData.ReceiptDate = new Date(QCSampledDateReceipt.getValue());
                ProcessQualityHeadersData.CompletionDate = new Date(QCCompletionDate.getValue());
                ProcessQualityHeadersData.creation_time = new Date();
                ProcessQualityHeadersData.ProcessStep = SHOPFLOOR_OPERATION_NAME;
                if (QCSampleSetData.length > 0) {
                    for (var data = 0; data < QCSampleSetData.length; data++) {
                        console.log('savmappingstarts', QCSampleSetData)
                        console.log('savmappingstartslength', QCSampleSetData.length)
                        var QCSamplePDSPostMappingdataJSON = {};
                        var QCSamplePostMappingheadersjoin = "";
                        var QCSamplePostMappingsetitemsjoin = "";
                        for (var headrs = 0; headrs < QCSampleSetData[data].Headers.length; headrs++) {
                            QCSamplePostMappingheadersjoin += QCSampleSetData[data].Headers[headrs].getText() + ";"
                        }
                        QCSamplePDSPostMappingdataJSON.Headers = QCSamplePostMappingheadersjoin;
                        QCSamplePDSPostMappingdataJSON.PDSSet = QCSampleSetData[data].PDSSetName;
                        for (var SetItems = 0; SetItems < QCSampleSetData[data].PDSSetItems.length; SetItems++) {
                            QCSamplePostMappingsetitemsjoin += "AttributeName:" + QCSampleSetData[data].PDSSetItems[SetItems].AttributeNameLabel.getText() + "," + "AttributeValue:" + QCSampleSetData[data].PDSSetItems[SetItems].AttributeTypeField.getValue() + ";"
                        }
                        QCSamplePDSPostMappingdataJSON.PDSKeyValue = QCSamplePostMappingsetitemsjoin;
                        QCSamplePostMappingdata[QCSamplePostMappingdata.length] = QCSamplePDSPostMappingdataJSON;
                    }
                    console.log('ProcessQualityJSONEntity', ProcessQualityJSONEntity)
                }
                if (QCYCRSampleSetObjData.length > 0) {
                    for (var YCRdata = 0; YCRdata < QCYCRSampleSetObjData.length; YCRdata++) {
                        console.log('savmappingstarts', QCYCRSampleSetObjData)
                        console.log('savmappingstartslength', QCYCRSampleSetObjData.length)
                        var QCSampleYCRPostMappingdataJSON = {};
                        var QCSampleYCRPostMappingsetitemsjoin = "";
                        QCSampleYCRPostMappingdataJSON.YCRSetName = QCYCRSampleSetObjData[YCRdata].YCRSetName;
                        for (var YCRSetItems = 0; YCRSetItems < QCYCRSampleSetObjData[YCRdata].YCRSetItems.length; YCRSetItems++) {
                            QCSampleYCRPostMappingsetitemsjoin += "AttributeName:" + QCYCRSampleSetObjData[YCRdata].YCRSetItems[YCRSetItems].AttributeNameLabel.getText() + QCYCRSampleSetObjData[YCRdata].YCRSetItems[YCRSetItems].AttributeNameFormulaLabel.getText() + "," + "AttributeValue:" + QCYCRSampleSetObjData[YCRdata].YCRSetItems[YCRSetItems].AttributeNameTextField.getValue() + ";"
                        }
                        QCSampleYCRPostMappingdataJSON.YCRKeyValue = QCSampleYCRPostMappingsetitemsjoin;
                        QCYCRSamplePostMappingdata[QCYCRSamplePostMappingdata.length] = QCSampleYCRPostMappingdataJSON;
                    }
                    console.log('ProcessQualityJSONEntity', ProcessQualityJSONEntity)
                }
                ProcessQualityJSONEntity.ProcessQualitySampleData = ProcessQualityHeadersData
                ProcessQualityJSONEntity.ProcessQualitySampleMappingData = QCSamplePostMappingdata
                ProcessQualityJSONEntity.ProcessQualitySampleYCRMappingData = QCYCRSamplePostMappingdata
                ProcessQualityJSONEntity.schemaName = schemaPackName;
                ProcessQualityJSONEntity.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateProcessSampleQualityData.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(ProcessQualityJSONEntity),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log('response', response)
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
            }

            function refreshdata() {
                QCBatchNumbertextTF.setValue("");
                QCARNoextTF.setValue("");
                QCMfgDate.setValue("");
                QCSampledDate.setValue("");
                QCSampledExpDate.setValue("");
                QCSampledQty.setValue("");
                QCSampleBatchSize.setValue("");
                QCSampleQtyReleased.setValue("");
                QCSampledDateReceipt.setValue("");
                QCCompletionDate.setValue("");
                QCSamplePassCheckbox.setChecked(false);
                QCSampleFailCheckbox.setChecked(false);
                for (var data = 0; data < QCSampleSetData.length; data++) {
                    for (var SetItems = 0; SetItems < QCSampleSetData[data].PDSSetItems.length; SetItems++) {
                        QCSampleSetData[data].PDSSetItems[SetItems].AttributeTypeField.setValue("");
                    }
                }
                for (var YCRdata = 0; YCRdata < QCYCRSampleSetObjData.length; YCRdata++) {
                    for (var YCRSetItems = 0; YCRSetItems < QCYCRSampleSetObjData[YCRdata].YCRSetItems.length; YCRSetItems++) {
                        QCYCRSampleSetObjData[YCRdata].YCRSetItems[YCRSetItems].AttributeNameTextField.setValue("");
                    }
                }
            }
            QClayoutUnit.createRow(QCunitNameLabel, QCBatchNumbertextTF, QCSampleARNoLabel, QCARNoextTF, QCSampleMfgDateLabel, QCMfgDate, QCSampleDateLabel, QCSampledDate);
            QClayoutUnit.createRow(QCSampleExpDateLabel, QCSampledExpDate, QCSampleQtyLabel, QCSampledQty, QCSampleBatchSizeLabel, QCSampleBatchSize, QCSampleQtyReleasedLabel, QCSampleQtyReleased);
            QClayoutUnit.createRow(QCSampleDateReceiptLabel, QCSampledDateReceipt, QCSampleCompletionLabel, QCCompletionDate);
            getQCPDSdata()
            getYCRQCData()
            if (QCSampleSetData.length > 0 || QCYCRSampleSetObjData.length > 0) {
                QClayoutUnit.createRow(QCSamplePassCheckbox, QCSampleFailCheckbox);
                QClayoutUnit.createRow(SaveQCPDSButton, PrintBatch);
            }
            console.log('paneldata', QCSamplePanel)
            return QClayoutUnit;
        } catch (exception) {
            sap.ui.commons.MessageBox.show("Please contact Development Team with snapshot and Exception Details=" + exception.message, "ERROR", "Unknown exception while loading Standard Transactions");
        } finally {}
    }
});