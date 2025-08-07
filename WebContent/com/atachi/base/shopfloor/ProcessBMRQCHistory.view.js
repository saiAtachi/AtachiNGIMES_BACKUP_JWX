sap.ui.jsview("com.atachi.base.shopfloor.ProcessBMRQCHistory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ProcessBMRQCHistory";
    },
    createContent: function(oController) {
        var PQCData = null;
        var PdsData = null;
        var YcrData = null;
        var globalycrarray = [];
        var printTempData = "";
        var globalpdsarray = [];
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
        });
        var searchCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var tableCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var tableLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1100px',
            widths: ['50px', '900px']
        });
        var buttonslayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px']
        });
        var pQCTable = new sap.ui.table.DataTable({
            width: '1000px',
            visibleRowCount: 2,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var pQCModel = new sap.ui.model.json.JSONModel();
        var pQCCols = {
            "cols": [{
                "ColumnName": "ARNo",
                "BindingAttribute": "ARNo"
            }, {
                "ColumnName": "Mfgdate",
                "BindingAttribute": "Mfgdate"
            }, {
                "ColumnName": "Sampleddate",
                "BindingAttribute": "Sampleddate"
            }, {
                "ColumnName": "Expirydate",
                "BindingAttribute": "Expirydate"
            }, {
                "ColumnName": "SampleQuantity",
                "BindingAttribute": "SampleQuantity"
            }, {
                "ColumnName": "BatchSize",
                "BindingAttribute": "BatchSize"
            }, {
                "ColumnName": "CompletionDate",
                "BindingAttribute": "CompletionDate"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }, {
                "ColumnName": "ProcessStep",
                "BindingAttribute": "ProcessStep"
            }, {
                "ColumnName": "QtyReleased",
                "BindingAttribute": "QtyReleased"
            }, {
                "ColumnName": "ReceiptDate",
                "BindingAttribute": "ReceiptDate"
            }, ]
        };
        var pdspanel = new sap.ui.commons.Panel({
            text: "PDS Panel"
        });
        var ycrpanel = new sap.ui.commons.Panel({
            text: "YCR Panel"
        });
        var PrintButton = new sap.ui.commons.Button({
            text: "Print",
            press: function() {
                if (QCBatchNumbertextTF.getValue() != "" && QCBatchNumbertextTF.getValue() != null) {
                    PrintData()
                } else {
                    mbox("ERROR", "Batch Number", "Please Enter Batch Number");
                }
            }
        });
        var SearchQCPDSButton = new sap.ui.commons.Button({
            text: "Search",
            press: function() {
                globalycrarray = [];
                globalpdsarray = [];
                pdspanel.removeAllContent();
                ycrpanel.removeAllContent();
                var batchnumber = QCBatchNumbertextTF.getValue();
                if (batchnumber != null && batchnumber != "") {
                    var processbmrsetQC = {};
                    processbmrsetQC.EntityName = "ProcessSamplingQualityData"
                    processbmrsetQC.Condition = [{
                        ColumnName: "BatchNumber",
                        Value: batchnumber
                    }];
                    processbmrsetQC.Projection = {
                        ARNo: true,
                        Mfgdate: true,
                        Sampleddate: true,
                        Expirydate: true,
                        SampleQuantity: true,
                        BatchSize: true,
                        QtyReleased: true,
                        ReceiptDate: true,
                        CompletionDate: true,
                        Status: true,
                        ProcessStep: true,
                    };
                    processbmrsetQC.TimeZone = [{
                        ColumnName: "Mfgdate"
                    }, {
                        ColumnName: "Sampleddate"
                    }, {
                        ColumnName: "Expirydate"
                    }, {
                        ColumnName: "ReceiptDate"
                    }, {
                        ColumnName: "CompletionDate"
                    }];
                    processbmrsetQC.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    processbmrsetQC.schemaName = schemaPackName;
                    processbmrsetQC.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(processbmrsetQC),
                        dataType: "json",
                        async: false,
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            console.log("pQCTable data isssss", data);
                            PQCData = data;
                            if (data.length > 0) {
                                pQCModel.setData({
                                    rows: data,
                                    pQCCols: pQCCols
                                });
                                pQCTable.setModel(pQCModel);
                                pQCTable.bindAggregation("columns", "/pQCCols/cols", function(sId, oContext) {
                                    var textTV = new sap.ui.commons.TextView();
                                    var bindString = oContext.getProperty("BindingAttribute");
                                    return new sap.ui.table.Column(sId, {
                                        label: "{ColumnName}",
                                        template: textTV.bindText(bindString),
                                        sortProperty: bindString,
                                        filterProperty: bindString
                                    });
                                });
                                pQCTable.bindRows("/rows");
                            } else {
                                mbox("ERROR", "Batch Number", "Entered Batch Number is Invalid");
                                return false;
                            }
                            getPDSData(data[0].ProcessStep, batchnumber);
                            getYCRData(data[0].ProcessStep, batchnumber);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                }
            }
        });
        //************************************************
        function getPDSData(operationName, batchnumber) {
            var pds = {};
            pds.EntityName = "ProcessSamplingQualityPDSDataMapping"
            pds.Condition = [{
                ColumnName: "BatchNumber",
                Value: batchnumber
            }, {
                ColumnName: "ProcessStep",
                Value: operationName
            }];
            pds.Projection = {
                PDSHeaders: true,
                PDSkeyValue: true,
                PDSSet: true
            };
            pds.schemaName = schemaPackName;
            pds.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(pds),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("pds data issssss", data);
                    PdsData = data;
                    if (data.length > 0) {
                        var pdsCols = {
                            "cols": [{
                                "ColumnName": "Attribute Name",
                                "BindingAttribute": "AttributeName"
                            }, {
                                "ColumnName": "Attribute Value",
                                "BindingAttribute": "AttributeValue"
                            }]
                        };
                        for (i = 0; i < data.length; i++) {
                            pdsArray = [];
                            var rowData = data[i].PDSkeyValue;
                            var rowVals = rowData.split(';');
                            console.log("rowVals-->" + rowVals.length + '<><><>' + rowVals);
                            for (j = 0; j < rowVals.length - 1; j++) {
                                pdsObj = {};
                                var attNameval = rowVals[j].split(',');
                                console.log('attNameval-->' + attNameval);
                                var attnameactarray = attNameval[0].split(',')[0].split(':');
                                var attnameactValarray = attNameval[1].split(',')[0].split(':');
                                var attributename = attnameactarray[1];
                                console.log("attributename-->" + attributename);
                                var attributeValue = attnameactValarray[1];
                                pdsObj.AttributeName = attributename;
                                pdsObj.AttributeValue = attributeValue;
                                pdsArray.push(pdsObj);
                            }
                            console.log('pdsObj-->' + pdsObj);
                            console.log('pdsArray-->' + pdsArray.length + '::' + pdsArray);
                            if (globalpdsarray.length < data.length) {
                                globalpdsarray.push(pdsArray);
                            }
                            var headerNameLabel = new sap.ui.commons.Label({
                                text: ""
                            });
                            headerNameLabel.setText(data[i].PDSHeaders)
                            var pdsModel = new sap.ui.model.json.JSONModel();
                            var pdssetTable = new sap.ui.table.DataTable({
                                width: '900px',
                                title: data[i].PDSSet,
                                visibleRowCount: 6,
                                selectionMode: sap.ui.table.SelectionMode.Single,
                                editable: true,
                            });
                            //****************************
                            pdsModel.setData({
                                rows: pdsArray,
                                pdsCols: pdsCols
                            });
                            pdssetTable.setModel(pdsModel);
                            pdssetTable.bindAggregation("columns", "/pdsCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            pdssetTable.bindRows("/rows");
                            //****************************
                            pdspanel.addContent(headerNameLabel);
                            pdspanel.addContent(pdssetTable);
                        }
                        console.log("globalpdsarray.....", globalpdsarray);
                    } else {
                        return false;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function getYCRData(operationName, batchnumber) {
            var ycr = {};
            ycr.EntityName = "ProcessSamplingQualityYCRDataMapping"
            ycr.Condition = [{
                ColumnName: "BatchNumber",
                Value: batchnumber
            }, {
                ColumnName: "ProcessStep",
                Value: operationName
            }];
            ycr.Projection = {
                YCRSet: true,
                YCRkeyValue: true
            };
            ycr.schemaName = schemaPackName;
            ycr.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(ycr),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("ycrdata is", data);
                    YcrData = data;
                    if (data.length > 0) {
                        var ycrCols = {
                            "cols": [{
                                "ColumnName": "Attribute Name",
                                "BindingAttribute": "AttributeName"
                            }, {
                                "ColumnName": "Attribute Value",
                                "BindingAttribute": "AttributeValue"
                            }]
                        };
                        for (i = 0; i < data.length; i++) {
                            ycrArray = [];
                            var rowData = data[i].YCRkeyValue;
                            var rowVals = rowData.split(';');
                            console.log("rowVals-->" + rowVals.length + '<><><>' + rowVals);
                            for (j = 0; j < rowVals.length - 1; j++) {
                                ycrObj = {};
                                var attNameval = rowVals[j].split(',');
                                console.log('attNameval-->' + attNameval);
                                var attnameactarray = attNameval[0].split(',')[0].split(':');
                                var attnameactValarray = attNameval[1].split(',')[0].split(':');
                                var attributename = attnameactarray[1];
                                console.log("attributename-->" + attributename);
                                var attributeValue = attnameactValarray[1];
                                ycrObj.AttributeName = attributename;
                                ycrObj.AttributeValue = attributeValue;
                                ycrArray[ycrArray.length] = ycrObj;
                            }
                            console.log('ycrObj-->' + ycrObj);
                            if (globalycrarray.length < data.length) {
                                globalycrarray.push(ycrArray);
                            }
                            console.log('ycrArray-->' + ycrArray.length + '::' + ycrArray);
                            var ycrModel = new sap.ui.model.json.JSONModel();
                            var ycrsetTable = new sap.ui.table.DataTable({
                                width: '900px',
                                title: data[i].YCRSet,
                                visibleRowCount: 6,
                                selectionMode: sap.ui.table.SelectionMode.Single,
                                editable: true,
                            });
                            //****************************
                            ycrModel.setData({
                                rows: ycrArray,
                                ycrCols: ycrCols
                            });
                            ycrsetTable.setModel(ycrModel);
                            ycrsetTable.bindAggregation("columns", "/ycrCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            ycrsetTable.bindRows("/rows");
                            //****************************
                            ycrpanel.addContent(ycrsetTable);
                        }
                        console.log("global array isss", globalycrarray);
                    } else {
                        return false;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //	************************************************
        var QCunitNameLabel = new sap.ui.commons.Label({
            text: "Batch Number"
        });
        var QCBatchNumbertextTF = new sap.ui.commons.TextField({});
        ////////////////////////////////////////////////////////////////////
        function PrintData() {
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("about:blank");
            winprint.document.write("<html>");
            winprint.document.write("<head><style>Caption {text-align: left;}" + "tr,td{font-family:Arial;font-size:16px;},h3,p{font-family:Arial;font-size:16px;} @page { margin-top: 14px; font-size:16px ;} </style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Process BMRQC History</h2></center>');
            winprint.document.write("<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'><h3>Batch Number </td><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + QCBatchNumbertextTF.getValue() + "<h3></td></tr></table><br>");
            printTempData = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>BATCH DATA</h4></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>ARNo:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].ARNo + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Mfgdate:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].Mfgdate + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Sampleddate:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].Sampleddate + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Expirydate:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].Expirydate + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>SampleQuantity::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].SampleQuantity + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	BatchSize::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].BatchSize + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>CompletionDate:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].CompletionDate + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Status:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].Status + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>ProcessStep:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].ProcessStep + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>QtyReleased:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].QtyReleased + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>ReceiptDate:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + PQCData[0].ReceiptDate + "</td></tr>" + "</table><br>";
            if (globalpdsarray.length > 0) {
                printTempData = printTempData + "<h3>***********************PDS Data Starts Here*******************</h3><br>";
                for (var j = 0; j < globalpdsarray.length; j++) {
                    printTempData += "<h4>***********************" + PdsData[j].PDSSet + "*******************</h4>";
                    if (PdsData[j].PDSHeaders != "" || PdsData[j].PDSHeaders != null || PdsData[j].PDSHeaders != undefined) {
                        printTempData += "<h4>" + PdsData[j].PDSHeaders + "</h4>";
                    }
                    printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Attribute Name </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Attribute Value </td></tr>";
                    for (var k = 0; k < globalpdsarray[j].length; k++) {
                        printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + globalpdsarray[j][k].AttributeName + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + globalpdsarray[j][k].AttributeValue + '</td></tr>';
                    }
                    printTempData += '</table><br>';
                }
            }
            if (globalycrarray.length > 0) {
                printTempData = printTempData + "<h3>***********************YCR Data Starts Here*******************</h3><br>";
                for (var j = 0; j < globalycrarray.length; j++) {
                    printTempData += "<h4>***********************" + YcrData[j].YCRSet + "*******************</h4>";
                    printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Attribute Name </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Attribute Value </td></tr>";
                    for (var k = 0; k < globalycrarray[j].length; k++) {
                        printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + globalycrarray[j][k].AttributeName + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + globalycrarray[j][k].AttributeValue + '</td></tr>';
                    }
                    printTempData += '</table><br>';
                }
            }
            winprint.document.write(printTempData);
            winprint.document.write('</body>');
            winprint.document.write("</html>");
            winprint.window.stop();
        }
        buttonslayout.createRow(QCunitNameLabel, QCBatchNumbertextTF, SearchQCPDSButton, PrintButton);
        tableLayout.createRow("", pQCTable);
        tableLayout.createRow("", pdspanel);
        tableLayout.createRow("", ycrpanel);
        searchCell.addContent(buttonslayout);
        tableCell.addContent(tableLayout);
        layout.createRow(searchCell);
        layout.createRow(tableCell);
        return layout;
    }
});