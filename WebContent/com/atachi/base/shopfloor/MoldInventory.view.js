sap.ui.jsview("com.atachi.base.shopfloor.MoldInventory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.MoldInventory";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "Mold Size",
                "BindingAttribute": "MoldSize"
            }, {
                "ColumnName": "Opening Balance",
                "BindingAttribute": "OpeningBalance"
            }, {
                "ColumnName": "Closing Balance",
                "BindingAttribute": "ClosingBalance"
            }, {
                "ColumnName": "Date",
                "BindingAttribute": "Today"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM"
            }, {
                "ColumnName": "Last Modified Date",
                "BindingAttribute": "Date"
            }]
        };
        var moldReceiptsCols = {
            "cols": [{
                "ColumnName": "Mold Size",
                "BindingAttribute": "MoldSize"
            }, {
                "ColumnName": "PO Number",
                "BindingAttribute": "PONumber"
            }, {
                "ColumnName": "Received Date",
                "BindingAttribute": "Date"
            }, {
                "ColumnName": "Receipts",
                "BindingAttribute": "Receipts"
            }, {
                "ColumnName": "Vendor",
                "BindingAttribute": "Vendor"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM"
            }, {
                "ColumnName": "ReceivedBy",
                "BindingAttribute": "ReceivedBy"
            }]
        };
        var moldnumberCols = {
            "cols": [{
                "ColumnName": "Mold Size",
                "BindingAttribute": "MoldSize"
            }, {
                "ColumnName": "Mold Number",
                "BindingAttribute": "MoldNumber"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }, {
                "ColumnName": "Received / Issued By",
                "BindingAttribute": "SessionUserId"
            }, {
                "ColumnName": "Received / Issued Date",
                "BindingAttribute": "Date"
            }]
        };
        var layoutNew = new sap.ui.commons.layout.MatrixLayout({
            width: "auto",
            columns: 8,
            widths: ['180px', '180px', '180px']
        });
        lossQtyflag = true;
        receivingQtyFlag = true;
        var MoldNumberTFFlag = true;
        var uomflag = true;
        var receiptFlag = true;
        var selectedMoldNumbers = null
        var MoldInventoryDataTable = new sap.ui.table.DataTable({
            title: "Mold Inventory",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        MoldInventoryDataTable.setWidth("1088px");
        var MoldReceiptsDataTable = new sap.ui.table.DataTable({
            title: "Mold Receipts",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        MoldReceiptsDataTable.setWidth("1088px");
        var MoldNumberDataTable = new sap.ui.table.DataTable({
            title: "Mold Number History",
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        MoldNumberDataTable.setWidth("1088px");
        var MoldNameLabel = new sap.ui.commons.Label({
            text: "Mold Name:"
        });
        var MoldNameCombo = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
                uomcombo.setValue('');
                MoldSizeTF.setValue('');
                ReceiptsTF.setValue('');
                PONumberTF.setValue('');
                VendorTF.setValue('');
                ServerResponse.setText('');
                for (var t = 1; t < moldnumberButton.length; t++) {
                    moldnumberButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                    moldnumberButton[t].setEnabled(true);
                }
                mouldnumbercount = 1
                console.log("mouldnumbercount : : :" + mouldnumbercount)
                if (MoldNameCombo.getValue() != '' && MoldNameCombo.getValue() != null && MoldNameCombo.getValue() != undefined && MoldNameCombo.getValue() != 'Select') {
                    MoldNameCombo.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        MoldNameCombo.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        var moldnumberButton = null;
        moldnumberButton = [];
        var moldnumberLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1060px',
            columns: 17,
            widths: ['58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px', '58px']
        });
        var moldnumberPanel = new sap.ui.commons.Panel({
            text: "Mold Numbers",
            width: "1070px"
        });
        var moldnumberCell = new sap.ui.commons.layout.MatrixLayoutCell();
        moldnumberCell.setColSpan(10);
        moldnumberCell.addContent(moldnumberPanel);
        loadMoldInventory();
        loadMoldReceipts();
        loadMoldNumbers();
        var MoldNumberLabel = new sap.ui.commons.Label({
            text: "Mold Number:",
            required: true
        });
        var MoldSizeLabel = new sap.ui.commons.Label({
            text: "Mold Size:",
            required: true
        });
        var MoldSizeTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                var moldsize = MoldSizeTF.getValue();
                var count = 0;
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "MoldNumbers";
                oAttributeMapData.Condition = [ //{ColumnName : "MoldSize",Value : moldsize}]
                    {
                        ColumnName: "Status",
                        Value: ['Received', 'ISSUED'],
                        ConType: "or"
                    }
                ];
                oAttributeMapData.Projection = {
                    MoldNumber: true,
                    Status: true
                };
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            for (var i = 0; i < data.length; i++) {
                                var moldNumber = data[i].MoldNumber
                                var status = data[i].Status
                                console.log("moldNumbe : :" + moldNumber);
                                for (j = 1; j < moldnumberButton.length; j++) {
                                    var moldname = moldnumberButton[j].getText()
                                    if (moldNumber == moldname) {
                                        if (status == 'Received' || status == 'ISSUED') {
                                            moldnumberButton[j].setEnabled(false)
                                            count++
                                        }
                                    }
                                }
                            }
                        } else {
                            for (k = 1; k < moldnumberButton.length; k++) {
                                moldnumberButton[k].setEnabled(true);
                            }
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                moldsizeflag = false;
                if (MoldSizeTF.getValue() != '' && MoldSizeTF.getValue() != null && MoldSizeTF.getValue() != undefined) {
                    MoldSizeTF.setValueState(sap.ui.core.ValueState.Success);
                    moldsizeflag = true;
                } else if (MoldSizeTF.getValue().trim() == "") {
                    mbox("ERROR", "Mold Size", ValidationMessages.ATA_0016_EMPTY);
                    moldsizeflag = false;
                }
            }
        });
        var ReceiptsLabel = new sap.ui.commons.Label({
            text: "Receipts:",
            required: true
        });
        var ReceiptsTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                receiptFlag = false;
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_214_INTEGER)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Receipts", ValidationMessages.ATA_009_NUMERIC);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    receiptFlag = true;
                }
            }
        });
        var PONumberLabel = new sap.ui.commons.Label({
            text: "PO Number:",
            required: true
        });
        var PONumberTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                if (PONumberTF.getValue() != '' && PONumberTF.getValue() != null && PONumberTF.getValue() != undefined) {
                    PONumberTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var receiveDateLabel = new sap.ui.commons.Label({
            text: "Receive Date:",
            required: true
        });
        var receiveDateTF = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue1",
                type: new sap.ui.model.type.Date({
                    pattern: "MMM dd, yyyy",
                    strictParsing: true
                })
            }
        }).setTooltip("Select Date");
        var VendorLabel = new sap.ui.commons.Label({
            text: "Vendor:",
            required: true
        });
        var VendorTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                if (VendorTF.getValue() != '' && VendorTF.getValue() != null && VendorTF.getValue() != undefined) {
                    VendorTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var receivingDefectsLabel = new sap.ui.commons.Label({
            text: "Receiving Defects:"
        });
        var receivingDefectscombo = new sap.ui.commons.ComboBox();
        receivingDefectscombo.setEditable(true);
        receivingDefectscombo.setTooltip("Select Defects");
        var uomLabel = new sap.ui.commons.Label({
            text: "UOM:",
            required: true
        });
        var uomcombo = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                uomflag = false;
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "UOM", ValidationMessages.ATA_0010_ALPHABETS);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    uomflag = true;
                }
            }
        });
        var receivingQtyLabel = new sap.ui.commons.Label({
            text: "Receiving Quantity:"
        });
        var receivingQtytxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                receivingQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_009_NUMERIC);
                else if (currentValue == 0 && currentValue != " ") mbox("ERROR", "Receiving Quantity", "Receiving Quantity must greater than Zero");
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    receivingQtyFlag = true;
                }
            }
        });
        var lossDefectsLabel = new sap.ui.commons.Label({
            text: "Loss Reason:"
        });
        var lossDefectscombo = new sap.ui.commons.ComboBox();
        lossDefectscombo.setEditable(true);
        lossDefectscombo.setTooltip("Select Loss Reason");
        var lossReasonLabel = new sap.ui.commons.Label({
            text: "Comment"
        });
        var lossReasontxt = new sap.ui.commons.TextArea({
            editable: false,
            change: function() {
                lossQtyflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.charAt("0") == " ") mbox("ERROR", "Loss Reason", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    lossQtyflag = true;
                }
            }
        });
        var receiveButton = new sap.ui.commons.Button({
            text: "Receive",
            press: receiveMold
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "ReasonCodes";
        oAttributeMapData.Projection = {
            ReasonCodesName: true,
            Category: true
        };
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var i = 0; i < data.length; i++) {
                    console.log(data[i].Category);
                    if (data[i].Category == "MATERIAL RECEIVING") {
                        receivingDefectscombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].ReasonCodesName
                        }));
                    } else if ((data[i].Category == "LOSS REASON")) {
                        lossDefectscombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].ReasonCodesName
                        }));
                    }
                }
                lossDefectscombo.setValue("");
                receivingDefectscombo.setValue("");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });

        function receiveMold() {
            console.log("selectedMoldNumber Save" + selectedMoldNumbers);
            var createJSONData = {};
            var data = {};
            if (verifyInputField()) {
                if (getPONumber()) {
                    if (selectedMoldNumbers != null && selectedMoldNumbers != "") {
                        if (parseInt(ReceiptsTF.getValue()) <= mouldnumbercount - 1) {
                            console.log("mouldnumbercount" + mouldnumbercount)
                            console.log("ReceiptsTF" + ReceiptsTF.getValue())
                            data.MoldName = "Mold";
                            data.MoldSize = MoldSizeTF.getValue();
                            data.UOM = uomcombo.getValue();
                            data.Receipts = parseInt(ReceiptsTF.getValue());
                            data.PONumber = PONumberTF.getValue();
                            data.Vendor = VendorTF.getValue();
                            data.ReceivedBy = sessionUserId;
                            createJSONData.JSONEntityData = data;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/MoldInventory.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(response) {
                                    console.log("Result==>", response);
                                    ServerResponse.setText(JSON.stringify(response));
                                    for (var m = 1; m < moldnumberButton.length; m++) {
                                        var style = moldnumberButton[m].getStyle()
                                        console.log("style" + style)
                                        if (style == "Reject") {
                                            var selectedMoldNumber = moldnumberButton[m].getText()
                                            console.log("selectedMoldNumber" + selectedMoldNumber);
                                            insertmoldNumbers(selectedMoldNumber, MoldSizeTF.getValue());
                                        }
                                    }
                                    loadMoldInventory();
                                    loadMoldReceipts();
                                    resetVars();
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                    else ServerResponse.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            mbox("ERROR", "Mold Numbers", "Please select the Maximum of Mold Numbers.");
                        }
                    } else {
                        mbox("ERROR", "Mold Numbers", "Please select the Mold Numbers.");
                    }
                } else {
                    mbox("ERROR", "PONumber", "We already received molds on this PO Number. Please enter other PO Number.");
                    resetVars();
                }
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }

        function insertmoldNumbers(selectedMoldNumber, MoldSize) {
            var createJSONData = {};
            var data = {};
            data.MoldSize = MoldSize;
            data.MoldNumber = selectedMoldNumber;
            data.Status = "Received";
            data.SessionUserId = sessionUserId;
            createJSONData.JSONEntityData = data;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/MoldNumbers.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    for (var t = 1; t < moldnumberButton.length; t++) {
                        moldnumberButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                        moldnumberButton[t].setEnabled(true);
                    }
                    loadMoldNumbers();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMoldInventory() {
            var viewData = {};
            viewData.EntityName = "MoldInventory";
            viewData.Projection = {
                MoldSize: true,
                OpeningBalance: true,
                ClosingBalance: true,
                UOM: true,
                Date: true,
                Today: true
            };
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        materialCols: materialCols
                    });
                    MoldInventoryDataTable.setModel(materialUserModel);
                    MoldInventoryDataTable.bindAggregation("columns", "/materialCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    MoldInventoryDataTable.setVisibleRowCount(10);
                    MoldInventoryDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMoldReceipts() {
            var viewData = {};
            viewData.EntityName = "Receipts";
            viewData.Projection = {
                MoldSize: true,
                UOM: true,
                Receipts: true,
                PONumber: true,
                Date: true,
                Vendor: true,
                ReceivedBy: true
            };
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("loadMoldReceipts", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        moldReceiptsCols: moldReceiptsCols
                    });
                    MoldReceiptsDataTable.setModel(materialUserModel);
                    MoldReceiptsDataTable.bindAggregation("columns", "/moldReceiptsCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    MoldReceiptsDataTable.setVisibleRowCount(10);
                    MoldReceiptsDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMoldNumbers() {
            var viewData = {};
            viewData.EntityName = "MoldNumbersHistory";
            viewData.Projection = {
                MoldSize: true,
                MoldNumber: true,
                Status: true,
                SessionUserId: true,
                Date: true
            };
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "Date"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("loadMold Numbers", datavalue);
                    var moldUserModel = new sap.ui.model.json.JSONModel();
                    moldUserModel.setData({
                        rows: datavalue,
                        moldnumberCols: moldnumberCols
                    });
                    MoldNumberDataTable.setModel(moldUserModel);
                    MoldNumberDataTable.bindAggregation("columns", "/moldnumberCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    MoldNumberDataTable.setVisibleRowCount(10);
                    MoldNumberDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadMolds() {
            console.log('Inside: ');
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Equipment";
            oAttributeMapData.Condition = [{
                ColumnName: "Category.EquipmentCategoryName",
                Value: "Molds"
            }];
            oAttributeMapData.Projection = {
                EquipmentName: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log('Inside1: ', data);
                    if (data.length > 0) {
                        for (var k = 0; k < data.length; k++) {
                            MoldNameCombo.addItem(new sap.ui.core.ListItem({
                                text: data[k].EquipmentName
                            }));
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        
        function verifyInputField() {
            if (MoldSizeTF.getValue().trim() == '' || MoldSizeTF.getValue() == null || MoldSizeTF.getValue() == undefined) {
                MoldSizeTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Mold Size", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (uomcombo.getValue().trim() == '' || uomcombo.getValue() == null) {
                uomcombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "UOM", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!uomflag) {
                uomcombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "UOM", ValidationMessages.ATA_0010_ALPHABETS);
                return false;
            } else if (!receiptFlag || ReceiptsTF.getValue().trim() == '' || ReceiptsTF.getValue() == null) {
                ReceiptsTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Receipts Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (PONumberTF.getValue().trim() == '' || PONumberTF.getValue() == null || PONumberTF.getValue() == undefined) {
                PONumberTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "PO Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (VendorTF.getValue().trim() == '' || VendorTF.getValue() == null || VendorTF.getValue() == undefined) {
                VendorTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Vendor ", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        moldNumbers();

        function moldNumbers() {
            for (var i = 1; i <= 100; i++) {
                if (i == 0) {
                    console.log('Restting equip arry 1234');
                    moldnumberButton = null;
                    moldnumberButton = [];
                    moldnumberButton.length = 0;
                } else if (i <= 9) {
                    moldnumberButton[i] = new sap.ui.commons.Button({
                        text: "M000" + i,
                        width: "60px",
                        height: "50px",
                        press: selectedMoldNumber
                    });
                    console.log(moldnumberButton[i].getText());
                } else if (i >= 10 && i <= 99) {
                    moldnumberButton[i] = new sap.ui.commons.Button({
                        text: "M00" + i,
                        width: "60px",
                        height: "50px",
                        press: selectedMoldNumber
                    });
                    console.log(moldnumberButton[i].getText());
                } else if (i >= 100) {
                    moldnumberButton[i] = new sap.ui.commons.Button({
                        text: "M0" + i,
                        width: "60px",
                        height: "50px",
                        press: selectedMoldNumber
                    });
                    console.log(moldnumberButton[i].getText());
                }
            }
            console.log('Inside row create');
            var equipLength = moldnumberButton.length;
            console.log('equipLength', equipLength);
            var lengthvar = equipLength / 5;
            console.log('lengthvar', lengthvar);
            lengthvar = parseInt(lengthvar);
            console.log('afteeer lengthvar', lengthvar);
            for (var j = 1; j < moldnumberButton.length; j++) {
                console.log("moldnumberButton.length" + moldnumberButton.length);
                moldnumberLayout.createRow(moldnumberButton[j], moldnumberButton[j + 1], moldnumberButton[j + 2], moldnumberButton[j + 3], moldnumberButton[j + 4], moldnumberButton[j + 5], moldnumberButton[j + 6], moldnumberButton[j + 7], moldnumberButton[j + 8], moldnumberButton[j + 9], moldnumberButton[j + 10], moldnumberButton[j + 11], moldnumberButton[j + 12], moldnumberButton[j + 13], moldnumberButton[j + 14], moldnumberButton[j + 15], moldnumberButton[j + 16], moldnumberButton[j + 17]);
                j = j + 16;
            }
            moldnumberPanel.addContent(moldnumberLayout);
            console.log('moldnumberLayout', moldnumberLayout);
        }
        var mouldnumbercount = 1;
        var validate = [];

        function selectedMoldNumber(event) {
            var attrName = event.getSource().getText();
            var count = 0;
            if (validate.indexOf(attrName) > -1) {
                mbox("INFORMATION", "Mold Number", "This Mold Number is already Selected");
                return false;
            } else {
                validate.push(attrName);
            }
            selectedMoldNumbers = attrName;
            console.log("selectedMoldNumbers" + selectedMoldNumbers)
            var Id1 = event.getSource().getId();
            for (var t = 1; t < moldnumberButton.length; t++) {
                if (moldnumberButton[t].getText() == attrName) {
                    var receiptcount = ReceiptsTF.getValue();
                    if (mouldnumbercount <= receiptcount) {
                        mouldnumbercount = mouldnumbercount + 1
                        console.log("totcount" + mouldnumbercount)
                        moldnumberButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
                        var style = moldnumberButton[t].getStyle()
                        console.log('style', style)
                        if (style == "Reject") {
                            count++;
                        }
                    } else {
                        mbox("ERROR", "Receipts", "You Have Reached Maximum number of Receipts");
                    }
                }
                console.log('equipmentButton: ', moldnumberButton[t].getText());
            }
            console.log("count value issss  ::: " + count);
        }

        function resetVars() {
            uomcombo.setValue('');
            MoldSizeTF.setValue('');
            ReceiptsTF.setValue('');
            PONumberTF.setValue('');
            VendorTF.setValue('');
            for (var t = 1; t < moldnumberButton.length; t++) {
                moldnumberButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                moldnumberButton[t].setEnabled(true);
            }
            mouldnumbercount = 1
        }

        function getPONumber() {
            var returnVar = true;
            var ponum = PONumberTF.getValue();
            var moldsize = MoldSizeTF.getValue();
            console.log('Inside ponum: ', ponum);
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Receipts";
            oAttributeMapData.Condition = [{
                ColumnName: "PONumber",
                Value: ponum
            }, {
                ColumnName: "MoldSize",
                Value: moldsize
            }];
            oAttributeMapData.Projection = {
                PONumber: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    console.log('getPONumber: ', data);
                    if (data.length > 0) {
                        console.log('data.length false: ', data.length);
                        returnVar = false;
                    } else {
                        console.log('data.length true: ', data.length);
                        returnVar = true;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return returnVar;
        }
        layoutNew.createRow(MoldSizeLabel, MoldSizeTF);
        layoutNew.createRow(uomLabel, uomcombo);
        layoutNew.createRow(ReceiptsLabel, ReceiptsTF);
        layoutNew.createRow(PONumberLabel, PONumberTF);
        layoutNew.createRow(VendorLabel, VendorTF, receiveButton);
        layoutNew.createRow(moldnumberCell);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        layoutNew.createRow(serverResponseMLC);
        var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(8);
        serverResponseDT.addContent(MoldInventoryDataTable);
        layoutNew.createRow(serverResponseDT);
        var moldReceiptsCell = new sap.ui.commons.layout.MatrixLayoutCell();
        moldReceiptsCell.setColSpan(8);
        moldReceiptsCell.addContent(MoldReceiptsDataTable);
        layoutNew.createRow(moldReceiptsCell);
        var moldNumberCell = new sap.ui.commons.layout.MatrixLayoutCell();
        moldNumberCell.setColSpan(8);
        moldNumberCell.addContent(MoldNumberDataTable);
        layoutNew.createRow(moldNumberCell);
        return layoutNew;
    }
});