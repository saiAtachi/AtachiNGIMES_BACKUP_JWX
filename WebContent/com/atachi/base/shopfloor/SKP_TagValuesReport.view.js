sap.ui.jsview("com.atachi.base.shopfloor.SKP_TagValuesReport", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.SKP_TagValuesReport";
    },
    createContent: function(oController) {
        var newrowdatavalue = null;
        var materialCols = {
            "cols": [{
                    "ColumnName": "SNO",
                    "BindingAttribute": "SNO"
                }, {
                    "ColumnName": "Tag Values",
                    "BindingAttribute": "TagValue"
                }, {
                    "ColumnName": "Creation_Time",
                    "BindingAttribute": "creation_time"
                }, {
                    "ColumnName": "Last_Modified_Time",
                    "BindingAttribute": "last_Modified_time"
                }
                
            ]
        };
        var layoutNew = new sap.ui.commons.layout.MatrixLayout({
            width: "auto",
            columns: 8,
            widths: ['100px', '180px', '300px', '180px']
        });
        TagIdComboFlag = true
        priceNumberFlag = true;
        supplierComboFlag = true;
        priceValidityNumberFlag = true;
        uomNumberFlag = true;
        var TagValuesDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.None //Single
        });
        TagValuesDataTable.setWidth("1088px");
        var TagNumberLabel = new sap.ui.commons.Label({
            text: "Tag Names:"
        });
        TagIdCombo = new sap.ui.commons.DropdownBox({
            width: "300px",
            editable: true,
            change: function(oEvent) {
                var tagvalue = TagIdCombo.getValue();
                console.log("tagvalue" + tagvalue);
                if (TagIdCombo.getValue() == '' || TagIdCombo.getValue() == null || TagIdCombo.getValue() == undefined || TagIdCombo.getValue() == 'Select') {
                    Printer.setEnabled(false);
                    refreshData()
                } else {
                    Printer.setEnabled(true);
                    selectTag(tagvalue);
                    loadPlcTagData(tagvalue);
                }
            }
        });
        TagIdCombo.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        var LowerLimitLabel = new sap.ui.commons.Label({
            text: "LowerLimit :"
        })
        var LowerLimittxt = new sap.ui.commons.TextField({
            editable: false,
            width: "300px"
        })
        var UpperLimitLabel = new sap.ui.commons.Label({
            text: "UpperLimit :"
        })
        var UpperLimittxt = new sap.ui.commons.TextField({
            editable: false,
            width: "300px"
        })
        var Printer = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: PrintRecords
        });
        var priceLabel = new sap.ui.commons.Label({
            text: "Price :",
            required: true,
        });
        var uomLabel = new sap.ui.commons.Label({
            text: "UOM :"
        });
        var uomNumbertxt = new sap.ui.commons.TextField({
            editable: true
        })
        var pricevalidity = new sap.ui.commons.Label({
            text: "Price Validity Days :",
            required: true,
        });
        var priceValidityNumbertxt = new sap.ui.commons.TextField({
            editable: true,
        })

        function selectTag(tagvalue) {
            var UOM;
            var selectedPartName = TagIdCombo.getValue().split("__");
            console.log(selectedPartName);
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "KepwarePLCFieldData";
            oAttributeMapData.Condition = [{
                ColumnName: "TagName",
                Value: tagvalue
            }];
            oAttributeMapData.Projection = {
                TagName: true,
                LowerLimit: true,
                UpperLimit: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                	if(data.length>0){
                    LowerLimit = data[0].LowerLimit;
                    LowerLimittxt.setValue(LowerLimit);
                    UpperLimit = data[0].UpperLimit;
                    UpperLimittxt.setValue(UpperLimit)
                	}
                	else {
                		refreshData()
                		Printer.setEnabled(false);
                	}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "KepwarePLCData";
        //oAttributeMapData_part.Condition =  [{ColumnName : "PartType",Value : "COMPONENT" ,ConType:"or"},{ColumnName : "PartType",Value : "SEMI-FINISHED",ConType:"or"}];
        oAttributeMapData_part.Projection = {
            TagName: true,
            //PartRevision : true
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var i = 0; i < data.length; i++) {
                    TagIdCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].TagName
                    }));
                }
                //TagIdCombo.setValue("");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        function loadPlcTagData(tagvalue) {
            var viewData = {};
            newrowdatavalue = [];
            viewData.EntityName = "KepwarePLCTagValue";
            viewData.Condition = [{
                ColumnName: "TagName",
                Value: tagvalue,
                ConType: "like"
            }]
            viewData.Projection = {
                TagValue: true,
                creation_time: true,
                last_Modified_time: true
            };
            viewData.TimeZone = [{
                ColumnName: "creation_time"
            }, {
                ColumnName: "last_Modified_time"
            }];
            viewData.Zone = "INDIA";
            viewData.Limit = 200;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    //supplierCombo.removeAllItems();
                	if(datavalue.length>0){
                    RecordsPrint = datavalue;
                    WinPrint = datavalue;
                    for (var i = 0; i < datavalue.length; i++) {
                        var Tagdatavalue = {}
                        var SNO = i + 1;
                        Tagdatavalue.SNO = SNO;
                        Tagdatavalue.TagValue = datavalue[i].TagValue;
                        Tagdatavalue.creation_time = datavalue[i].creation_time;
                        Tagdatavalue.last_Modified_time = datavalue[i].last_Modified_time;
                        newrowdatavalue[newrowdatavalue.length] = Tagdatavalue;
                    }
                    console.log("datavalue" + datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    //materialUserModel.refresh()
                    materialUserModel.setData({
                        rows: newrowdatavalue,
                        materialCols: materialCols
                    });
                    TagValuesDataTable.setModel(materialUserModel);
                    TagValuesDataTable.bindAggregation("columns", "/materialCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    TagValuesDataTable.setVisibleRowCount(datavalue.length + 1);
                    TagValuesDataTable.bindRows("/rows");
                }
                else {
                	
                }
                    
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function refreshData() {
            LowerLimittxt.setValue("");
            UpperLimittxt.setValue("");
            TagValuesDataTable.unbindRows()
        }

        function PrintRecords() {
            var RecordData = WinPrint;
            var wipData = TagIdCombo.getValue();
            var lowerlimitValue = LowerLimittxt.getValue();
            var upperlimitValue = UpperLimittxt.getValue();
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><title>SK Pharma Tag Values</title><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page {margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body background=Lightblue>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">SK Pharma Tag Values</h2></center>');
            winprint.document.write("<table ><tr><td><B>Tag Name :</B></td><td><u>" + wipData + "</td></tr></u></table>");
            winprint.document.write("<table ><tr><td><B>Tag Lower Limit :</B></td><td>" + lowerlimitValue + "</td></tr></table>");
            winprint.document.write("<table ><tr><td><B>Tag Upper Limit :</B></td><td>" + upperlimitValue + "</td></tr></table>");
            var RecordIssued = RecordsPrint;
            var table = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<thead>" + "<tr><h3></h3></tr>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Tag Value</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation_Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Last_Modified_Time</th>"
            "</tr>";
            "</thead>";
            console.log("Testing", RecordIssued)
            for (var i = 0; i < RecordIssued.length; i++) {
                if (RecordIssued[i].TagValue != null && RecordIssued[i].TagValue != undefined) {
                    tagValue = RecordIssued[i].TagValue
                } else {
                    tagValue = "";
                }
                if (RecordIssued[i].creation_time != null && RecordIssued[i].creation_time != undefined) {
                    creationTime = RecordIssued[i].creation_time
                } else {
                    creationTime = "";
                }
                if (RecordIssued[i].last_Modified_time != null && RecordIssued[i].last_Modified_time != undefined) {
                    lastModifiedtime = RecordIssued[i].last_Modified_time
                } else {
                    lastModifiedtime = "";
                }
                table += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (tagValue) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (creationTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (lastModifiedtime) + '</td>'
                '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        layoutNew.createRow('', TagNumberLabel, TagIdCombo);
        layoutNew.createRow('', LowerLimitLabel, LowerLimittxt);
        layoutNew.createRow('', UpperLimitLabel, UpperLimittxt, Printer);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        layoutNew.createRow(serverResponseMLC);
        serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(8);
        serverResponseDT.addContent(TagValuesDataTable);
        layoutNew.createRow(serverResponseDT);
        return layoutNew;
    }
});