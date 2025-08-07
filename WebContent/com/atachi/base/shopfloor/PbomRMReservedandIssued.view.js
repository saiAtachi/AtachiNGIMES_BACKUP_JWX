sap.ui.jsview("com.atachi.base.shopfloor.PbomRMReservedandIssued", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.PbomRMReservedandIssued";
    },
    createContent: function(oController) {
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px'
        });
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 4,
            widths: ['160px', '160px', '200px', '160px', '160px', '160px']
        });
        var packWeighingId = null;
        arraybatch = [];
        var batchQuantity = null;
        var weighedQtyFlag = false;
        var batchNoLabel = null;
        var batchNoText = null;
        var bomNameLabel = null;
        var bomNameCombo = null;
        var partNameLabel = null;
        var partNameCombo = null;
        var partBatchLabel = null;
        var partBatchCombo = null;
        var equipmentNameLabel = null;
        var equipmentNameCombo = null;
        var operatorNameLabel = null;
        var operatorNameText = null;
        var grossQtyLabel = null;
        var grossQtyText = null;
        var tareQtyLabel = null;
        var tareQtyText = null;
        var plannedQtyLabel = null;
        var plannedQtyText = null;
        var batchQtyLabel = null;
        var batchQtyText = null;
        var uomLabel = null;
        var weighedQtyLabel = null;
        var weighedQtyText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var lotQuantity = 0;
        var operationNameflag = false;
        var weighedQtyFlag = false;
        var batchQtyFlag = false;
        var plannedQtyFlag = false;
        var grossQtyFlag = false;
        var tareQtyFlag = false;
        packweighingCols = {
            "cols": [{
                "ColumnName": "Plan Order No",
                "BindingAttribute": "PlanOrder",
                //"width" : "120px"
            }, {
                "ColumnName": "BomName",
                "BindingAttribute": "PbomKey/PbomName",
                //"width" : "120px"
            }, {
                "ColumnName": "PackingMaterialName",
                "BindingAttribute": "PartKey/PackingMaterialName",
                //"width" : "120px"
            }, {
                "ColumnName": "RecommendedWeight",
                "BindingAttribute": "RecommendedWeight",
                //"width" : "120px"
            }, {
                "ColumnName": "GrossWeight",
                "BindingAttribute": "GrossWeight",
                //"width" : "120px"
            }, {
                "ColumnName": "TareWeight",
                "BindingAttribute": "TareWeight",
                //"width" : "120px"
            }, {
                "ColumnName": "ActualWeight",
                "BindingAttribute": "ActualWeight",
                //"width" : "120px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                //"width" : "120px"
            }, {
                "ColumnName": "OperatorName",
                "BindingAttribute": "ContextId/EmployeeName",
                //"width" : "120px"
            }, ]
        };
        WEIGHING_PROJECTION = {
            PackWeighingId: true,
            BatchNo: true,
            PbomKey: {
                PbomName: true,
                PbomRevision: true
            },
            PlanOrder: true,
            ContextId: {
                EmployeeName: true
            },
            PartKey: {
                PackingMaterialName: true,
                PMUOM: true
            },
            Status: true,
            ActualWeight: true,
            TareWeight: true,
            GrossWeight: true,
            RecommendedWeight: true
        };
        batchNoLabel = new sap.ui.commons.Label({
            text: "Plan Order No:"
        });
        batchNoText = new sap.ui.commons.DropdownBox({
            tooltip: "Plan Order No",
            editable: true
        });
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        bomNameLabel = new sap.ui.commons.Label({
            text: "PbomName:"
        });
        bomNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Bom Name",
            editable: true
        });
        partNameLabel = new sap.ui.commons.Label({
            text: "PackingMaterialName:"
        });
        partNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Name",
            enabled: true
        });
        partBatchLabel = new sap.ui.commons.Label({
            text: "Part Batch No:"
        });
        partBatchCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Batch No",
            editable: true
        });
        operatorNameLabel = new sap.ui.commons.Label({
            text: "OperatorName:"
        });
        operatorNameText = new sap.ui.commons.TextField({
            tooltip: "OperatorName",
            editable: false,
        });
        grossQtyLabel = new sap.ui.commons.Label({
            text: "GrossQty:"
        });
        grossQtyText = new sap.ui.commons.TextField({
            tooltip: "GrossQty",
            change: function() {
                tareQtyText.setValue('');
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    grossQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0016_EMPTY);
                    grossQtyFlag = false;
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    grossQtyFlag = true;
                }
            }
        });
        tareQtyLabel = new sap.ui.commons.Label({
            text: "TareQty:"
        });
        tareQtyText = new sap.ui.commons.TextField({
            tooltip: "TareQty",
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    tareQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0016_EMPTY);
                    tareQtyFlag = false;
                } else if (parseFloat(grossQtyText.getValue()) < this.getValue()) {
                    mbox("ERROR", "Tare Qty", "Tare Qty Should be less than Gross Quantity");
                    this.setValueState(sap.ui.core.ValueState.Error);
                    tareQtyFlag = false;
                } else {
                    if (grossQtyText.getValue() != null && grossQtyText.getValue() != '') {
                        var netQuantity = parseFloat(grossQtyText.getValue()) - parseFloat(this.getValue());
                        weighedQtyText.setValue(netQuantity);
                        this.setValueState(sap.ui.core.ValueState.Success);
                        tareQtyFlag = true;
                    } else {
                        tareQtyFlag = false;
                        this.setValueState(sap.ui.core.ValueState.Error);
                        mbox("ERROR", "Gross Qty", "Please Enter the Gross Quantity");
                    }
                }
            }
        });
        plannedQtyLabel = new sap.ui.commons.Label({
            text: "PlannedQty:"
        });
        plannedQtyText = new sap.ui.commons.TextField({
            tooltip: "PlannedQty",
            editable: false
        });
        batchQtyLabel = new sap.ui.commons.Label({
            text: "BatchQty:"
        });
        batchQtyText = new sap.ui.commons.TextField({
            tooltip: "Batch Qty",
            editable: false
        });
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
        weighedQtyLabel = new sap.ui.commons.Label({
            text: "NetQty:"
        });
        weighedQtyText = new sap.ui.commons.TextField({
            tooltip: "NetQty",
            editable: false,
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    weighedQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Net Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Net Qty", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    weighedQtyFlag = true;
                }
            }
        });
        var createpackweighing = new sap.ui.commons.Button({
            text: "Create Packweighing&Dispensing",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createpackweighingandDispensing
        });
        var addPackweighing = new sap.ui.commons.Button({
            text: "Issue Material",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addweight
        });
        var printBatch = new sap.ui.commons.Button({
            text: "Print Batch",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: batchPrint
        });
        var approve = new sap.ui.commons.Button({
            text: "Dispense",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addApproval
        });
        var packweighingTable = new sap.ui.table.DataTable({
            title: "Packweighing Table",
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        packweighingTable.setColumnHeaderVisible(true);
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
        onitDataLoad();
        onitBatchLoad();
        addPackweighing.setEnabled(false);

        function onitBatchLoad() {
            createpackweighing.setEnabled(false);
            var onChangeLoad = {};
            onChangeLoad.EntityName = "PlanOrder";
            onChangeLoad.Condition = [{
                ColumnName: "Status",
                Value: 'Open'
            }];
            onChangeLoad.Projection = {
                PlanOrderNumber: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    batchNoText.removeAllItems();
                    var count = 0;
                    for (var i = 0; i < data.length; i++) {
                        batchNoText.addItem(new sap.ui.core.ListItem({
                            text: data[i].PlanOrderNumber
                        }));
                    }
                    if (data != null && data.length > 0) {
                        try {
                            batchNoText.setValue(data[0].PlanOrderNumber);
                            batchNoText.fireChange();
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                }
            });
        }

        function onitDataLoad() {
            if (batchNoText.getValue() != undefined) {
                var packweighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "PackWeighing";
                equiLoad.Projection = WEIGHING_PROJECTION;
                equiLoad.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: batchNoText.getValue()
                }, {
                    ColumnName: "Type",
                    Value: 'Batch Drive'
                }];
                equiLoad.schemaName = schemaPackName;
                equiLoad.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(equiLoad),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(equip) {
                        packweighingModel.setData({
                            rowvalue: equip,
                            packweighingCols: packweighingCols
                        });
                        packweighingTable.setModel(packweighingModel);
                        packweighingTable.bindAggregation("columns", "/packweighingCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        packweighingTable.bindRows("/rowvalue");
                    }
                });
            }
        }
        createpackweighing.setEnabled(true);

        function createpackweighingandDispensing() {
            addPackweighing.setEnabled(true);
            createpackweighing.setEnabled(false);
            if (batchNoText.getValue() != null && batchNoText.getValue() != '') {
                var packweighingData = {};
                var createJSONData = {};
                packweighingData.ContextId = CONTEXT_OBJECT.ContextId;
                packweighingData.batchNo = batchNoText.getValue();
                packweighingData.bomName = bomNameCombo.getValue();
                packweighingData.Type = "Batch Drive";
                packweighingData.contentValue = "NEW";
                packweighingData.LotQuantity = lotQuantity;
                createJSONData.JSONEntityData = packweighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreatePackWeighing.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        createpackweighing.setEnabled(false);
                        ServerResponse.setText(data);
                        onitDataLoad();
                    }
                });
            } else {
                ServerResponse.setText("Please Enter the Batch No");
            }
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var packweighingDialog = new sap.ui.commons.Dialog();
        packweighingDialog.setKeepInWindow(true);
        packweighingDialog.setWidth("500px");
        packweighingDialog.setHeight("300px");
        packweighingDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        packweighingDialog.setDefaultButton(buttonClose);
        var eSignUserLabel = new sap.ui.commons.Label({
            text: "User ID :",
            labelFor: "eSignUserTF"
        });
        eSignUserTF = new sap.ui.commons.TextField();
        var eSignPasswordLabel = new sap.ui.commons.Label({
            text: "Password :",
            labelFor: "eSignPasswordTF"
        });
        var eSignPasswordTF = new sap.ui.commons.PasswordField({
            change: function() {
                eSignButton.focus();
            }
        });
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        eSignButton.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    eSignData.UserId = userid;
                    eSignData.Password = password;
                    eSignData.ESign = true;
                    eSignData.schemaName = schemaPackName;
                    eSignData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(eSignData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    // oController.startUnit();
                                    var createJSONData = {};
                                    var data = {};
                                    data.PackWeighingId = packWeighingId;
                                    data.Status = "APPROVED";
                                    data.contentValue = "UPDATE";
                                    createJSONData.JSONEntityData = data;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/CreatePackWeighing.xsjs",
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
                                            ServerResponse.setText(response);
                                            onitDataLoad();
                                            approve.setEnabled(false);
                                        }
                                    });
                                    packweighingDialog.close();
                                } else {
                                    eSignResponseTV.setText("Esign Respose: " + response);
                                }
                            }
                        }
                    });
                }
            }
        });
        approve.setEnabled(false);
        var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        packweighingDialog.addContent(unitDialogLayout);
        var batchDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 3,
            widths: ['200px', '200px', ]
        });
        var unitbuttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        var batchPrintTV = new sap.ui.commons.TextView();
        var batchDialog = new sap.ui.commons.Dialog();
        batchDialog.setKeepInWindow(true);
        batchDialog.setWidth("500px");
        batchDialog.setHeight("300px");
        batchDialog.addButton(unitbuttonClose);
        batchDialog.setDefaultButton(unitbuttonClose);

        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("PackWeighingId:    " + arraybatch[0] + "\n" + "PlanOrder:       " + arraybatch[1] + "\n" + "PbomName:       " + arraybatch[2] + "\n" + "BomItemName:   " + arraybatch[3] + "\n" + "RecommendedWeight:" + arraybatch[4] + "\n" + "OperatorName:  " + arraybatch[5] + "\n");
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            batchDialogLayout.createRow(eSignResponseCell.addContent(batchPrintTV));
            batchDialog.addContent(batchDialogLayout);
            batchDialog.open();
        }

        function addApproval() {
            addESignatureContents();
        }

        function addESignatureContents() {
            unitDialogLayout.removeAllRows();
            eSignUserTF.setValue("");
            eSignPasswordTF.setValue("");
            eSignResponseTV.setText("");
            packweighingDialog.setTitle("Electronic Signature Required");
            unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            unitDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            unitDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            packweighingDialog.open();
        }

        function clearAllFields() {
            //partBatchCombo.removeAllItems();
            //partNameCombo.removeAllItems();
            plannedQtyText.setValue('');
            grossQtyText.setValue('');
            tareQtyText.setValue('');
            weighedQtyText.setValue('');
            batchQtyText.setValue('');
        }

        function addweight() {
            if (InputField()) {
                var packweighingData = {};
                var createJSONData = {};
                packweighingData.ContextId = CONTEXT_OBJECT.ContextId;
                packweighingData.batchNo = batchNoText.getValue();
                packweighingData.bomName = bomNameCombo.getValue();
                packweighingData.partName = partNameCombo.getValue();
                packweighingData.plannedQty = plannedQtyText.getValue();
                packweighingData.grossQty = grossQtyText.getValue();
                packweighingData.tareQty = tareQtyText.getValue();
                packweighingData.weighedQty = weighedQtyText.getValue();
                packweighingData.receivingBatchNumber = partBatchCombo.getValue();
                packweighingData.contentValue = "ADD";
                packweighingData.PackWeighingId = packWeighingId;
                createJSONData.JSONEntityData = packweighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreatePackWeighing.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        packweighingTable.clearSelection();
                        ServerResponse.setText(data);
                        clearAllFields();
                        onitDataLoad();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Enter All the Fields");
            }
        }

        function InputField() {
            if (batchNoText.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Plan Order Number", ValidationMessages.ATA_0016_EMPTY);
                //mbox("ERROR", "Batch No","Please Select the Batch No");
                return false;
            } else if (bomNameCombo.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (partNameCombo.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (partBatchCombo.getValue() == '' || partBatchCombo.getValue() == null) {
                mbox("ERROR", "Part Batch No", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (operatorNameText.getValue() == '' || operatorNameText.getValue() == null) {
                mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (batchQtyText.getValue() == '' || batchQtyText.getValue() == null) {
                mbox("ERROR", "Batch Qty", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            /*else if(!weighedQtyFlag)
							 {
								 mbox("ERROR", "Net Qty","Please Enter the Net Qty");
								 return false;
							 }*/
            else if (!tareQtyFlag) {
                mbox("ERROR", "Tare Qty", "Please Enter the Tare Qty");
                return false;
            } else if (!grossQtyFlag) {
                mbox("ERROR", "Gross Qty", "Please Enter the Gross Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) <= 0 && weighedQtyText.getValue() != null && weighedQtyText.getValue() != "") {
                mbox("ERROR", "Net Qty", "Please Enter the Net Quantity and Greater than zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Batch Qty");
                return false;
            }
            /*else if(parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) 
            							 {
            								mbox("ERROR", "Net Qty","Should Be Equal To Planned Qty");
            								return false;
            							 }*/
            else if (parseFloat(weighedQtyText.getValue()) == 0) {
                mbox("ERROR", "Net Qty", "Should not be Equal to Zero");
                return false;
            } else return true;
        }
        batchNoText.attachChange(function() {
            onitDataLoad();
            createpackweighing.setEnabled(true);
            var packweighingLoad = {};
            packweighingLoad.EntityName = "PackWeighing";
            packweighingLoad.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: batchNoText.getValue()
                }
                /*,{
                										ColumnName : "Type",
                										Value : 'Batch Drive'
                									} */
            ];
            packweighingLoad.schemaName = schemaPackName;
            packweighingLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(packweighingLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    if (returnValue.length > 0) {
                        createpackweighing.setEnabled(false);
                        //partBatchCombo.setEnable(false);
                    } else {
                        partBatchCombo.setEnabled(true);
                    }
                }
            });
            var batchNo = batchNoText.getValue();
            var operationName = CONTEXT_OBJECT.OperationName;
            if (batchNo != null && batchNo != '') {
                bomNameCombo.removeAllItems();
                var onChangeLoad = {};
                onChangeLoad.EntityName = "Pbom";
                /*onChangeLoad.Match = {
                	UnitKey : {
                		UnitNumber : batchNo
                	},
                	Status : "UNIT_QUEUED"
                };*/
                /*onChangeLoad.Condition = [ {
                	ColumnName : "CurrentOperationName",
                	Value : operationName
                } ];*/
                onChangeLoad.Projection = {
                    PbomName: true,
                    PbomRevision: true,
                    BatchQuantity: true
                    /*,
                    											UnitKey : {
                    												OrderItemObj : {
                    													PbomKey : {
                    														PbomName : true,
                    														PbomRevision : true
                    													}
                    												}
                    											}*/
                };
                onChangeLoad.schemaName = schemaPackName;
                onChangeLoad.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(onChangeLoad),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(returnValue) {
                        // console.log("sample",equip);
                        // var bomTemplate = new
                        // sap.ui.core.ListItem({text
                        // :
                        // "{bomFromPath>UnitKey/OrderItemObj/BomKey/PbomName}"+"__"+"{bomFromPath>UnitKey/OrderItemObj/BomKey/PbomRevision}"});
                        for (var i = 0; i < returnValue.length; i++) bomNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].PbomName + "__" + returnValue[i].PbomRevision
                        }));
                        if (returnValue != null && returnValue.length > 0) {
                            try {
                                if (bomGlobal != null) bomNameCombo.setValue(bomGlobal);
                                else bomNameCombo.setValue(returnValue[0].PbomName + "__" + returnValue[0].PbomRevision);
                                // if(bomNameCombo.getValue()!=null
                                // &&
                                // bomNameCombo.getValue()!='')
                                lotQuantity = returnValue[0].BatchQuantity;
                                /*bomNameCombo
                                		.fireChange(bomNameCombo
                                				.getValue());*/
                            } catch (e) {
                                console.log("from", e);
                            }
                        }
                    }
                });
            } else {
                ServerResponse.setText("No BatchNo Found");
            }
        });
        bomNameCombo.attachChange(function() {
            var bomName = this.getValue();
            console.log("PbomName" + bomName);
            var splitbomName = bomName.split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "PbomItem";
            onChangeLoad.Condition = [{
                ColumnName: "PbomKey.PbomName",
                Value: splitbomName[0]
            }, {
                ColumnName: "PbomKey.PbomRevision",
                Value: splitbomName[1]
            }, ];
            // onChangeLoad.Match = {PbomKey:{PbomName
            // :splitbomName[0]},PbomKey:{PbomRevision
            // :splitbomName[1]}};
            onChangeLoad.Projection = {
                PartKey: {
                    PackingMaterialName: true
                },
                PlannedQty: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    /*
                     * var bomItemTemplate = new
                     * sap.ui.core.ListItem({text :
                     * "{bomItemFromPath>BomItemName}"});
                     * var bomItemModel = new
                     * sap.ui.model.json.JSONModel();
                     * bomItemModel.setData({bomItemPathRows :
                     * returnValue});
                     * sap.ui.getCore().setModel(bomItemModel,"bomItemFromPath");
                     * partNameCombo.bindItems("bomItemFromPath>/bomItemPathRows",bomItemTemplate);
                     */
                    partNameCombo.removeAllItems();
                    for (var i = 0; i < returnValue.length; i++) partNameCombo.addItem(new sap.ui.core.ListItem({
                        text: returnValue[i].PartKey.PackingMaterialName
                    }));
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            if (partNumberGlobal != null) partNameCombo.setValue(partNumberGlobal);
                            else partNameCombo.setValue(returnValue[0].PartKey.PackingMaterialName);
                            // if(bomNameCombo.getValue()!=null
                            // &&
                            // bomNameCombo.getValue()!='')
                            partNameCombo.fireChange(partNameCombo.getValue());
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                    // plannedQtyText.bindProperty("text","bomItemModel>/PlannedQty");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        partBatchCombo.attachChange(function() {
            var batchNumberValue = partBatchCombo.getValue();
            for (var index = 0; index < batchQuantity.length; index++) {
                if (batchQuantity[index].BatchNumber == batchNumberValue) {
                    batchQtyText.setValue(batchQuantity[index].ApprovedQuantity);
                    console.log("batchQtyText", batchQuantity);
                    if (batchQuantity[index].PMUOM != '') {
                        batchQtyLabel.setText("Part Batch No:[" + batchQuantity[index].PMUOM + "]:");
                    } else {
                        batchQtyLabel.setText("Part Batch No:");
                    }
                    break;
                }
            }
        });
        partNameCombo.attachChange(function() {
            var partName = partNameCombo.getValue();
            var partSplit = partName.split("__");
            var bomSplit = bomNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "PbomItem";
            onChangeLoad.Condition = [{
                ColumnName: "PartKey.PackingMaterialName",
                Value: partSplit[0]
            }, {
                ColumnName: "PbomKey.PbomName",
                Value: bomSplit[0]
            }, {
                ColumnName: "PbomKey.PbomRevision",
                Value: parseInt(bomSplit[1])
            }, ];
            onChangeLoad.Projection = {
                PlannedQty: true,
                PartKey: {
                    PMUOM: true
                }
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    // console.log("sample",equip);
                    if (returnValue[0].PartKey.PMUOM != null && returnValue[0].PartKey.PMUOM != '') {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        //plannedQtyLabel.setText(returnValue[0].PartKey.UOM);
                        plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.PMUOM + "]:");
                    } else {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        plannedQtyLabel.setText("PlannedQty:");
                        //uomLabel.setText("");
                    }
                    // partBatchCombo.removeAllItems();
                    var onChangePartLoad = {};
                    onChangePartLoad.EntityName = "PackingMaster";
                    onChangePartLoad.Condition = [{
                        ColumnName: "PackingMaterialNumber",
                        Value: partSplit[0]
                    }, {
                        ColumnName: "QCStatus",
                        Value: "Received"
                    }];
                    onChangePartLoad.Projection = {
                        BatchNumber: true,
                        ReceivedQuantity: true,
                        //ApprovedQuantity:true,
                        UOM: true
                    };
                    onChangePartLoad.schemaName = schemaPackName;
                    onChangePartLoad.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(onChangePartLoad),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(returnAdd) {
                            batchQuantity = returnAdd;
                            var receivingbatchTemplate = new sap.ui.core.ListItem({
                                text: "{receivingbatchFromPath>BatchNumber}"
                            });
                            var batchItemModel = new sap.ui.model.json.JSONModel();
                            batchItemModel.setData({
                                batchItemPathRows: returnAdd
                            });
                            sap.ui.getCore().setModel(batchItemModel, "receivingbatchFromPath");
                            partBatchCombo.bindItems("receivingbatchFromPath>/batchItemPathRows", receivingbatchTemplate);
                            if (returnAdd.length > 0) {
                                partBatchCombo.setValue(returnAdd[0].BatchNumber);
                                batchQtyText.setValue(returnAdd[0].ReceivedQuantity);
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        }
                    });
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        packweighingTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = packweighingTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "RESERVED") {
                addPackweighing.setEnabled(true);
                //partBatchCombo.setEnabled(false);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                approve.setEnabled(true);
                arraybatch = [];
                packWeighingId = data.getProperty("PackWeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = packWeighingId;
                var batchNo = data.getProperty("PlanOrder", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                /*batchNoText.setValue(batchNo);
                batchNoText.fireChange(batchNoText
                		.getValue());*/
                var bomName = data.getProperty("PbomKey/PbomName", selectedRowIndex);
                var bomRevision = data.getProperty("PbomKey/PbomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                /*
                 * bomNameCombo.addItem(new
                 * sap.ui.core.ListItem( { text :
                 * bomName+"__"+bomRevision }));
                 */
                console.log("Sampleeeeeeeeee" + bomGlobal);
                bomNameCombo.addItem(new sap.ui.core.ListItem({
                    text: bomGlobal
                }));
                // bomNameCombo.setValue(bomGlobal);
                bomNameCombo.fireChange(bomNameCombo.getValue());
                var partNumber = data.getProperty("PartKey/PackingMaterialName", selectedRowIndex);
                // partNameCombo.setValue(partNumber+"__"+partRevision);
                partNumberGlobal = partNumber;
                /* + "__"
                												+ partRevision;*/
                arraybatch[arraybatch.length] = partNumber;
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                console.log("arraybatch", arraybatch);
            } else {
                partBatchCombo.setEnabled(true);
                addPackweighing.setEnabled(false);
                approve.setEnabled(false);
                packWeighingId = null;
                partNumberGlobal = null;
                bomGlobal = null;
            }
        });
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText, createpackweighing);
        layoutUnit1.createRow(bomNameLabel, bomNameCombo, partNameLabel, partNameCombo);
        layoutUnit1.createRow(partBatchLabel, partBatchCombo, plannedQtyLabel, plannedQtyText);
        layoutUnit1.createRow(batchQtyLabel, batchQtyText, grossQtyLabel, grossQtyText);
        layoutUnit1.createRow(tareQtyLabel, tareQtyText, weighedQtyLabel, weighedQtyText, uomLabel);
        layoutUnit1.createRow(operatorNameLabel, operatorNameText);
        layoutUnit1.createRow(sampleLabel, addPackweighing, printBatch);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        layoutUnit1.createRow(serverResponseMLC);
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(packweighingTable);
        layoutUnit1.createRow(selectedListBoxMLC1);
        selectedListBoxMLC.addContent(layoutUnit1);
        layoutUnit.createRow(selectedListBoxMLC);
        return layoutUnit;
    }
});