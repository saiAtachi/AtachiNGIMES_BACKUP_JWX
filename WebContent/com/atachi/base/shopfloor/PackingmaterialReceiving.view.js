sap.ui.jsview("com.atachi.base.shopfloor.PackingmaterialReceiving", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.PackingmaterialReceiving";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "PackingMaterialNumber",
                "BindingAttribute": "PackingMaterialNumber",
                "width": "100px"
            }, {
                "ColumnName": "BatchNumber",
                "BindingAttribute": "BatchNumber",
                "width": "100px"
            }, {
                "ColumnName": "PSerialNumber",
                "BindingAttribute": "PSerialNumber",
                "width": "100px"
            }, {
                "ColumnName": "ReceivingDefects",
                "BindingAttribute": "ReceivingDefects",
                "width": "100px"
            }, {
                "ColumnName": "LossReason",
                "BindingAttribute": "LossReason",
                "width": "100px"
            }, {
                "ColumnName": "ReceivedQuantity",
                "BindingAttribute": "ReceivedQuantity",
                "width": "100px"
            }, {
                "ColumnName": "RemainingQuantity",
                "BindingAttribute": "RemainingQuantity",
                "width": "100px"
            }, {
                "ColumnName": "LossQuantity",
                "BindingAttribute": "LossQuantity",
                "width": "100px"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM",
                "width": "100px"
            }, {
                "ColumnName": "Comment",
                "BindingAttribute": "Comment",
                "width": "100px"
            }, ]
        };
        var layoutNew = new sap.ui.commons.layout.MatrixLayout({
            width: "auto",
            columns: 8,
            widths: ['180px', '180px', '180px']
        });
        lossQtyflag = true;
        receivingQtyFlag = true;
        pSerialNumberflag = true;
        uomflag = true;
        lossDefectsflag = true;
        var materialMasterDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        materialMasterDataTable.setWidth("1088px");
        loadMaterialMaster();
        var partNumberLabel = new sap.ui.commons.Label({
            text: "Packing Material Number:"
        });
        partIdCombo = new sap.ui.commons.DropdownBox({
            editable: true,
        });
        partIdCombo.addItem(new sap.ui.core.ListItem({
            text: 'Select'
        }));

        function uom() {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "PackingMaterial"
            oAttributeMapData.Condition = [{
                ColumnName: "PackingMaterialName",
                Value: partIdCombo.getValue()
            }];
            oAttributeMapData.Projection = {
                PMUOM: true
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
                    uomcombo.setValue(data[0].PMUOM);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        partIdCombo.attachChange(function() {
            var partId = partIdCombo.getValue();
            if (partId.trim() != "Select") {
                uom();
            } else {
                uomcombo.setValue("");
                pSerialNumbertxt.setValue("");
                pBatchNumbertxt.setValue("");
                receivingDefectscombo.setValue("");
                uomcombo.setValue("");
                receivingQtytxt.setValue("");
                lossQtytxt.setValue("");
                lossDefectscombo.setValue("NA");
                lossReasontxt.setValue("");
            }
        });

        function Refresh() {
            partIdCombo.setValue("");
            uomcombo.setValue("");
            pSerialNumbertxt.setValue("");
            pBatchNumbertxt.setValue("");
            receivingDefectscombo.setValue("");
            uomcombo.setValue("");
            receivingQtytxt.setValue("");
            lossQtytxt.setValue("");
            lossDefectscombo.setValue("NA");
            lossReasontxt.setValue("");
        }
        var pSerialNumberLabel = new sap.ui.commons.Label({
            text: "PSerialNumber:"
        });
        var pSerialNumbertxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                pSerialNumberflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.charAt("0") == " ") mbox("ERROR", "PSerialNumber", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    pSerialNumberflag = true;
                }
            }
        });
        var pBatchNumberflag = true;
        var pBatchNumberLabel = new sap.ui.commons.Label({
            text: "Batch Number:"
        });
        var pBatchNumbertxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                pBatchNumberflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.charAt("0") == " ") mbox("ERROR", "Batch Number", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    pBatchNumberflag = true;
                }
            }
        });
        var receivingDefectsLabel = new sap.ui.commons.Label({
            text: "Receiving Defects:"
        });
        var receivingDefectscombo = new sap.ui.commons.DropdownBox();
        receivingDefectscombo.setEditable(true);
        receivingDefectscombo.setTooltip("Select Defects");
        var uomLabel = new sap.ui.commons.Label({
            text: "UOM:"
        });
        var uomcombo = new sap.ui.commons.TextField({
            editable: true,
            change: function() {}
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
        var lossQtyLabel = new sap.ui.commons.Label({
            text: "Loss Quantity:"
        });
        var lossQtytxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                lossQtyflag = false;
                lossReasontxt.setEditable(false);
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_009_NUMERIC);
                else if (parseInt(currentValue) >= parseInt(receivingQtytxt.getValue())) mbox("ERROR", "Loss Quantity", "Loss Quantity Should be Less Than Receiving Quantity");
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    lossQtyflag = true;
                    lossReasontxt.setEditable(true);
                }
            }
        });
        var lossDefectsLabel = new sap.ui.commons.Label({
            text: "Loss Reason:"
        });
        var lossDefectscombo = new sap.ui.commons.DropdownBox();
        lossDefectscombo.setEditable(true);
        lossDefectscombo.setTooltip("Select Loss Reason");
        lossDefectscombo.attachChange(function() {
            var selectedReasonCode = lossDefectscombo.getValue();
            if (selectedReasonCode == "NA") {
                lossQtytxt.setEnabled(false);
                lossQtytxt.setValue("");
                lossReasontxt.setValue("");
                lossReasontxt.setEditable(false);
            }
        });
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
        var passButton = new sap.ui.commons.Button({
            text: "Submit",
            press: function() {
                var partId = partIdCombo.getValue();
                if (partId.trim() == "Select") {
                    mbox("INFORMATION", "Packing Material Number", "Please Select The Packing Material Number");
                    return false;
                } else {
                    createPartMaster();
                }
            }
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // Loading Parts		                    
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "PackingMaterial";
        oAttributeMapData_part.Projection = {
            PackingMaterialName: true
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    partIdCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].PackingMaterialName
                    }));
                }
                try {
                    partIdCombo.fireChange(partIdCombo.getValue());
                } catch (e) {
                    console.log("from", e);
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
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
                lossDefectscombo.addItem(new sap.ui.core.ListItem({
                    text: 'NA'
                }));
                receivingDefectscombo.addItem(new sap.ui.core.ListItem({
                    text: ''
                }));
                for (var i = 0; i < data.length; i++) {
                    console.log(data[i].Category);
                    if (data[i].Category == "MATERIAL RECEIVING") {
                        receivingDefectscombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].ReasonCodesName
                        }));
                    } else if ((data[i].Category == "LOSS REASON")) lossDefectscombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].ReasonCodesName
                    }));
                }
                lossDefectscombo.setValue('');
                receivingDefectscombo.setValue('');
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });

        function createPartMaster() {
            var createJSONData = {};
            var data = {};
            if (verifyInputField()) {
                data.PackingMaterialNumber = partIdCombo.getValue();
                data.PSerialNumber = pSerialNumbertxt.getValue();
                data.BatchNumber = pBatchNumbertxt.getValue();
                data.ReceivingDefects = receivingDefectscombo.getValue();
                data.UOM = uomcombo.getValue();
                data.ReceivedQuantity = parseInt(receivingQtytxt.getValue());
                data.LossQuantity = lossQtytxt.getValue();
                data.LossReason = lossDefectscombo.getValue();
                data.Comment = lossReasontxt.getValue();
                createJSONData.JSONEntityData = data;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/PackingMaterialMaster.xsjs",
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
                        Refresh();
                        loadMaterialMaster();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) {
                            ServerResponse.setText(JSON.stringify(response.responseText));
                        } else {
                            ServerResponse.setText("Invalid Service Name");
                        }
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }

        function loadMaterialMaster() {
            var viewData = {};
            viewData.EntityName = "PackingMaster";
            viewData.Projection = {
                PackingMaterialNumber: true,
                BatchNumber: true,
                PSerialNumber: true,
                ReceivingDefects: true,
                UOM: true,
                ReceivedQuantity: true,
                RemainingQuantity: true,
                LossQuantity: true,
                LossReason: true,
                Comment: true
            };
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    console.log("datavalue", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        materialCols: materialCols
                    });
                    materialMasterDataTable.setModel(materialUserModel);
                    materialMasterDataTable.bindAggregation("columns", "/materialCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    materialMasterDataTable.setVisibleRowCount(10);
                    materialMasterDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function verifyInputField() {
            if (!uomflag || uomcombo.getValue() == '') {
                uomcombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "UOM", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!pSerialNumberflag || pSerialNumbertxt.getValue() == '') {
                pSerialNumbertxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "PSerialNumber", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!pBatchNumberflag || pBatchNumbertxt.getValue() == '') {
                pBatchNumbertxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Batch Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!receivingQtyFlag || receivingQtytxt.getValue() == '') {
                receivingQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!lossQtyflag || lossQtytxt.getValue() == '') {
                lossQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!receivingQtyFlag /*|| receivingDefectscombo.getValue()==''*/ ) {
                receivingDefectscombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        layoutNew.createRow(partNumberLabel, partIdCombo);
        layoutNew.createRow(pSerialNumberLabel, pSerialNumbertxt);
        layoutNew.createRow(pBatchNumberLabel, pBatchNumbertxt);
        layoutNew.createRow(receivingDefectsLabel, receivingDefectscombo);
        layoutNew.createRow(uomLabel, uomcombo);
        layoutNew.createRow(receivingQtyLabel, receivingQtytxt);
        layoutNew.createRow(lossQtyLabel, lossQtytxt);
        layoutNew.createRow(lossDefectsLabel, lossDefectscombo);
        layoutNew.createRow(lossReasonLabel, lossReasontxt, passButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        layoutNew.createRow(serverResponseMLC);
        serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(8);
        serverResponseDT.addContent(materialMasterDataTable);
        layoutNew.createRow(serverResponseDT);
        return layoutNew;
    }
});