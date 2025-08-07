sap.ui.jsview("com.atachi.base.shopfloor.Label", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Label";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['160px', '160px', '160px', '160px', '160px', '160px', '100px', '10px']
        });
        var dynamicLablelayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 7,
            widths: ['160px', '160px', '160px', '160px', '160px', '160px', '40px']
        });
        var unitNumberTF = new sap.ui.commons.TextField().bindProperty("value", "HistoryModel>/UnitNumber");
        var unitNumberTFLabel = new sap.ui.commons.Label({
            text: "Unit Number :"
        });
        var ComboBoxlabel = new sap.ui.commons.Label({
            text: "Select Label Name"
        });
        var labelComboBox = new sap.ui.commons.DropdownBox({});
        labelComboBox.removeAllItems();
        var viewData = {};
        viewData.EntityName = "ConfigurationValues";
        viewData.Match = {
            ConfigurationAttribute: {
                AttributeType: "Items",
                EntityType: "Label"
            }
        };
        viewData.Projection = {
            EntityName: true,
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName    = cdsName
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(labelData) {
                console.log("labelData11:-", labelData);
                labelComboBox.addItem(new sap.ui.core.ListItem({
                    text: "Select"
                }));
                for (var i = 0; i < labelData.length; i++) {
                    labelComboBox.addItem(new sap.ui.core.ListItem({
                        text: labelData[i].EntityName
                    }))
                }
                try {
                    labelComboBox.fireChange();
                } catch (exception) {}
              
            },
        });
        var configuredFields = [];
        labelComboBox.attachChange(function() {
            var selectedLabel = labelComboBox.getValue();
            if (labelComboBox.getValue() == "Select") {
                dynamicLablelayout.removeAllRows();
                unitNumberTF.setValue("");
            } else {
                if (selectedLabel != undefined && selectedLabel != "") {
                    var viewData = {};
                    viewData.EntityName = "ConfigurationValues";
                    viewData.Match = {
                        EntityName: selectedLabel,
                        ConfigurationAttribute: {
                            AttributeType: "Items",
                            EntityType: "Label"
                        }
                    };
                    viewData.Projection = {
                        AttributeValues: true
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName    = cdsName
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(labelData) {
                            console.log("AttributeValues:-", labelData);
                            if (labelData.length == 1) {
                                var labelDataStr = labelData[0].AttributeValues;
                                configuredFields = labelDataStr.split(";");
                                console.log("configuredFields:-", configuredFields);
                            }
                        },
                    });
                }
            }
        });
        var finalSearchData = null;
        var unitModel = new sap.ui.model.json.JSONModel();
        var historyModel = new sap.ui.model.json.JSONModel();
        // this function is use to search unit history.
        var searchHistoryButton = new sap.ui.commons.Button({
            text: "Search Label",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                selectedunitNumber = unitNumberTF.getValue();
                if (labelComboBox.getValue() == "Select") {
                    mbox("INFORMATION", "Label Name", "Please Select The Label Name");
                    printButton.setEnabled(false);
                    return false;
                } else {
                    printButton.setEnabled(true);
                    console.log("selectedunitNumber-" + selectedunitNumber);
                    var viewFilterData = {};
                    viewFilterData.Projection = {
                        UnitKey: true
                    };
                    viewFilterData.EntityName = "Unit";
                    viewFilterData.Condition = [{
                        ColumnName: "UnitNumber",
                        Value: selectedunitNumber
                    }];
                    viewFilterData.Projection = {
                        UnitKey: true,
                        UnitNumber: true,
                        OrderItemObj: {
                            OrderItemNumber: true,
                            OrderKey: {
                                OrderNumber: true,
                                PlannedCompletionDate: true
                            }
                        }
                    };
                    viewFilterData.schemaName = schemaPackName;
                    viewFilterData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewFilterData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            if (data.length > 0) {
                                console.log("data--", data);
                                finalSearchData = data;
                                loadDynamicLabel(data);
                            } else {
                                ClearData();
                            }
                        }
                    });
                }
            }
        });

        function loadDynamicLabel(data) {
            dynamicLablelayout.removeAllRows();
            if (data.length > 0) {
                for (var index = 0; index < configuredFields.length; index++) {
                    var lable = new sap.ui.commons.TextView({
                        text: configuredFields[index]
                    });
                    switch (configuredFields[index]) {
                        case "UnitNumber":
                            if (data[0].UnitNumber != undefined) var valueTV = new sap.ui.commons.TextView({
                                text: data[0].UnitNumber
                            });
                            dynamicLablelayout.createRow(lable, valueTV);
                            break;
                        case "OrderNumber":
                            if (data[0].OrderItemObj != undefined && data[0].OrderItemObj.OrderKey != undefined && data[0].OrderItemObj.OrderKey.OrderNumber != undefined) var valueTV = new sap.ui.commons.TextView({
                                text: data[0].OrderItemObj.OrderKey.OrderNumber
                            });
                            dynamicLablelayout.createRow(lable, valueTV);
                            break;
                        case "OrderItemNumber":
                            if (data[0].OrderItemObj != undefined && data[0].OrderItemObj.OrderItemNumber != undefined) var valueTV = new sap.ui.commons.TextView({
                                text: data[0].OrderItemObj.OrderItemNumber
                            });
                            dynamicLablelayout.createRow(lable, valueTV);
                            break;
                    }
                }
            }
        }

        function ClearData() {
            var labelCombo = labelComboBox.getValue();
            var Unit = unitNumberTF.getValue();
            if (labelCombo.trim() == "Select") {
                mbox("INFORMATION", "Label Name", "Please Select The Label Name");
                printButton.setEnabled(false);
                return false;
            } else if (Unit.trim() == '') {
                mbox("INFORMATION", "Unit Number", "Please Enter The Unit Number");
                printButton.setEnabled(false);
                return false;
            } else {
                mbox("INFORMATION", "Unit Number", "Please Enter The Valid Unit Number");
                printButton.setEnabled(false);
                dynamicLablelayout.removeAllRows();
            }
        }
        var printButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (labelComboBox.getValue() == "Select") {
                    mbox("ERROR", " Label Name", "Please Select The  Label Name");
                    printButton.setEnabled(false);
                    return false;
                } else if (unitNumberTF.getValue() == '' || unitNumberTF.getValue() == null || unitNumberTF.getValue() == undefined) {
                    mbox("ERROR", " Unit Number", "Please Select The  Unit Number");
                    printButton.setEnabled(false);
                    return false;
                } else {
                    Record();
                }
            }
        });

        function Record() {
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;} @page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Label Serial Numbers</h2></center>');
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >";
            if (finalSearchData != null && finalSearchData.length > 0) {
                for (var index = 0; index < configuredFields.length; index++) {
                    if (configuredFields[index] != "") {
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + configuredFields[index] + "</td>"
                        switch (configuredFields[index]) {
                            case "UnitNumber":
                                if (finalSearchData[0].UnitNumber != undefined) table1 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + finalSearchData[0].UnitNumber + "</td></tr>"
                                break;
                            case "OrderNumber":
                                if (finalSearchData[0].OrderItemObj != undefined && finalSearchData[0].OrderItemObj.OrderKey != undefined && finalSearchData[0].OrderItemObj.OrderKey.OrderNumber != undefined) table1 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + finalSearchData[0].OrderItemObj.OrderKey.OrderNumber + "</td></tr>"
                                break;
                            case "OrderItemNumber":
                                if (finalSearchData[0].OrderItemObj != undefined && finalSearchData[0].OrderItemObj.OrderItemNumber != undefined) table1 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + finalSearchData[0].OrderItemObj.OrderItemNumber + "</td></tr>"
                                break;
                        }
                    }
                }
            }
            winprint.document.write('</table><br><br>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
        }
        var serverResponseTV = serverResponseTV = new sap.ui.commons.TextView();
        serverResponseTV.setText("");
        layout.createRow(ComboBoxlabel, labelComboBox);
        layout.createRow(unitNumberTFLabel, unitNumberTF);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponseTV);
        layout.createRow(serverResponseMLC);
        layout.createRow("", searchHistoryButton, printButton);
        var dynamicLablelayoutMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dynamicLablelayoutMLC.setColSpan(8);
        dynamicLablelayoutMLC.addContent(dynamicLablelayout);
        layout.createRow(dynamicLablelayoutMLC);
        return layout;
    }
});