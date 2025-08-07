sap.ui.jsview("com.atachi.base.shopfloor.FinishedWeighingandDispensing_Alpine", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FinishedWeighingandDispensing_Alpine";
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
        var finishedWeighingId = null;
        arraybatch = [];
        var batchQuantity = null;
        var weighedQtyFlag = false;
        var batchNoLabel = null;
        var batchNoText = null;
        var bomNameLabel = null;
        var bomNameCombo = null;
        var partNameLabel = null;
        var partNameCombo = null;
        var equipmentNameLabel = null;
        var equipmentNameCombo = null;
        var operatorNameLabel = null;
        var operatorNameText = null;
        var plannedQtyLabel = null;
        var plannedQtyText = null;
        var uomLabel = null;
        var weighedQtyLabel = null;
        var weighedQtyText = null;
        var ingredientLabel = null;
        var ingredientText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var lotQuantity = 0;
        var weighedQtyFlag = null;
        var Ingredientflag = null;
        weighingCols = {
            "cols": [{
                "ColumnName": "BatchNo",
                "BindingAttribute": "BatchNo",
                "width": "130px"
            }, {
                "ColumnName": "BomName",
                "BindingAttribute": "BomKey/BomName",
                "width": "140px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartKey/PartName",
                "width": "140px"
            }, {
                "ColumnName": "IngredientName",
                "BindingAttribute": "IngredientName",
                "width": "140px"
            }, {
                "ColumnName": "RecommendedWeight",
                "BindingAttribute": "RecommendedWeight",
                "width": "50px"
            }, {
                "ColumnName": "ActualWeight",
                "BindingAttribute": "ActualWeight",
                "width": "50px"
            }, {
                "ColumnName": "EquipmentName",
                "BindingAttribute": "EquipmentName",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "130px"
            }, {
                "ColumnName": "OperatorName",
                "BindingAttribute": "ContextId/EmployeeName",
                "width": "70px"
            }, ]
        };
        WEIGHING_PROJECTION = {
            FinishedWeighingId: true,
            BatchNo: true,
            BomKey: {
                BomName: true,
                BomRevision: true
            },
            ContextId: {
                EmployeeName: true
            },
            PartKey: {
                PartName: true,
                PartRevision: true
            },
            Status: true,
            EquipmentName: true,
            ActualWeight: true,
            RecommendedWeight: true,
            IngredientName: true
        };
        batchNoLabel = new sap.ui.commons.Label({
            text: "BatchNo:"
        });
        batchNoText = new sap.ui.commons.DropdownBox({
            tooltip: "Batch No",
            editable: true
        });
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        bomNameLabel = new sap.ui.commons.Label({
            text: "BomName:"
        });
        bomNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Bom Name",
            editable: true
        });
        partNameLabel = new sap.ui.commons.Label({
            text: "ProductName:"
        });
        partNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Product Name",
            editable: true
        });
        equipmentNameLabel = new sap.ui.commons.Label({
            text: "EquipmentName:"
        });
        equipmentNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "EquipmentName",
            editable: true
        });
        operatorNameLabel = new sap.ui.commons.Label({
            text: "OperatorName:"
        });
        operatorNameText = new sap.ui.commons.TextField({
            tooltip: "OperatorName",
            editable: false
        });
        plannedQtyLabel = new sap.ui.commons.Label({
            text: "PlannedQty:"
        });
        plannedQtyText = new sap.ui.commons.TextField({
            tooltip: "PlannedQty",
            editable: false
        });
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
        weighedQtyLabel = new sap.ui.commons.Label({
            text: "WeighedQty:"
        });
        weighedQtyText = new sap.ui.commons.TextField({
            tooltip: "WeighedQty",
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    weighedQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Weighed Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Weighed Qty", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    weighedQtyFlag = true;
                }
            }
        });
        ingredientLabel = new sap.ui.commons.Label({
            text: "Ingredient:"
        });
        ingredientText = new sap.ui.commons.TextField({
            tooltip: "Ingredient",
            change: function() {
                Ingredientflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Ingredient", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Ingredient", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    Ingredientflag = true;
                }
            }
        });
        var createweighing = new sap.ui.commons.Button({
            text: "Create Weighing&Dispensing",
            enabled: false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createweighingandDispensing
        });
        var addWeighing = new sap.ui.commons.Button({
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
        var weighingTable = new sap.ui.table.DataTable({
            title: "Weighing Table",
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
        onInitLoad();
        onitDataLoad();
        onitBatchLoad();
        addWeighing.setEnabled(false);

        function onitBatchLoad() {
            createweighing.setEnabled(false);
            var operationName = CONTEXT_OBJECT.OperationName;
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "UNIT_FINISHED"
            };
            onChangeLoad.Condition = [{
                ColumnName: "CurrentOperationName",
                Value: operationName
            }];
            onChangeLoad.Projection = {
                UnitKey: {
                    UnitNumber: true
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
                    var batchTemplate = new sap.ui.core.ListItem({
                        text: "{batchFromPath>UnitKey/UnitNumber}"
                    });
                    var batchModel = new sap.ui.model.json.JSONModel();
                    batchModel.setData({
                        batchPathRows: returnValue
                    });
                    sap.ui.getCore().setModel(batchModel, "batchFromPath");
                    batchNoText.bindItems("batchFromPath>/batchPathRows", batchTemplate);
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            batchNoText.setValue(returnValue[0].UnitKey.UnitNumber);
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
                var weighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "FinishedWeighing";
                equiLoad.Projection = WEIGHING_PROJECTION;
                equiLoad.Condition = [{
                    ColumnName: "BatchNo",
                    Value: batchNoText.getValue()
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
                        weighingModel.setData({
                            rowvalue: equip,
                            weighingCols: weighingCols
                        });
                        weighingTable.setModel(weighingModel);
                        weighingTable.bindAggregation("columns", "/weighingCols/cols", function(sId, oContext) {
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
                        weighingTable.bindRows("/rowvalue");
                    }
                });
            }
        }

        function onInitLoad() {
            var equiLoad = {};
            equiLoad.EntityName = "Equipment";
            equiLoad.Projection = {
                EquipmentName: true
            };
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
                    console.log("sample", equip);
                    var equipmentTemplate = new sap.ui.core.ListItem({
                        text: "{equipmentFromPath>EquipmentName}"
                    });
                    var equipmentModel = new sap.ui.model.json.JSONModel();
                    equipmentModel.setData({
                        equipmentPathRows: equip
                    });
                    sap.ui.getCore().setModel(equipmentModel, "equipmentFromPath");
                    equipmentNameCombo.bindItems("equipmentFromPath>/equipmentPathRows", equipmentTemplate);
                }
            });
        }
        createweighing.setEnabled(true);

        function createweighingandDispensing() {
            addWeighing.setEnabled(true);
            createweighing.setEnabled(false);
            if (batchNoText.getValue() != null && batchNoText.getValue() != '') {
                var weighingData = {};
                var createJSONData = {};
                weighingData.ContextId = CONTEXT_OBJECT.ContextId;
                weighingData.batchNo = batchNoText.getValue();
                weighingData.bomName = bomNameCombo.getValue();
                weighingData.contentValue = "NEW";
                weighingData.LotQuantity = lotQuantity;
                createJSONData.JSONEntityData = weighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedWeighing.xsjs",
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
                        createweighing.setEnabled(false);
                        ServerResponse.setText(data);
                        onitDataLoad();
                    }
                });
            } else {
                ServerResponse.setText("Please Enter the Batch No");
            }
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var weighingDialog = new sap.ui.commons.Dialog();
        weighingDialog.setKeepInWindow(true);
        weighingDialog.setWidth("500px");
        weighingDialog.setHeight("300px");
        weighingDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        weighingDialog.setDefaultButton(buttonClose);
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
                                    data.FinishedWeighingId = finishedWeighingId;
                                    data.Status = "APPROVED";
                                    data.contentValue = "UPDATE";
                                    createJSONData.JSONEntityData = data;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedWeighing.xsjs",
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
                                    weighingDialog.close();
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
        weighingDialog.addContent(unitDialogLayout);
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
            batchPrintTV.setText("FinishedWeighingId:    " + arraybatch[0] + "\n" + "BatchNo:       " + arraybatch[1] + "\n" + "BomName:       " + arraybatch[2] + "\n" + "BomItemName:   " + arraybatch[3] + "\n" + "IngredientName:" + arraybatch[4] + "\n" + "RecommendedWeight:" + arraybatch[5] + "\n" + "EquipmentName: " + arraybatch[6] + "\n" + "OperatorName:  " + arraybatch[7] + "\n");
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
            weighingDialog.setTitle("Electronic Signature Required");
            unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            unitDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            unitDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            weighingDialog.open();
        }

        function addweight() {
            if (InputField()) {
                var weighingData = {};
                var createJSONData = {};
                weighingData.ContextId = CONTEXT_OBJECT.ContextId;
                weighingData.batchNo = batchNoText.getValue();
                weighingData.bomName = bomNameCombo.getValue();
                weighingData.partName = partNameCombo.getValue();
                weighingData.equipmentName = equipmentNameCombo.getValue();
                weighingData.plannedQty = plannedQtyText.getValue();
                weighingData.weighedQty = weighedQtyText.getValue();
                weighingData.ingredient = ingredientText.getValue();
                weighingData.contentValue = "ADD";
                weighingData.FinishedWeighingId = finishedWeighingId;
                createJSONData.JSONEntityData = weighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedWeighing.xsjs",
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
                        weighingTable.clearSelection();
                        ServerResponse.setText(data);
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
                mbox("ERROR", "Batch Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (bomNameCombo.getValue() == '' || bomNameCombo.getValue() == null) {
                mbox("ERROR", "BomName", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (partNameCombo.getValue() == '' || partNameCombo.getValue() == null) {
                mbox("ERROR", "BomItemName", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (equipmentNameCombo.getValue() == '' || equipmentNameCombo.getValue() == null) {
                mbox("ERROR", "EquipmentName", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (operatorNameText.getValue() == '' || operatorNameText.getValue() == null) {
                mbox("ERROR", "OperationName", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (plannedQtyText.getValue() == '' || plannedQtyText.getValue() == null) {
                mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0016_EMPTY);
            } else if (!weighedQtyFlag) {
                mbox("ERROR", "Planned Qty", "Please Enter the Weighed Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) {
                mbox("ERROR", "Weighed Qty", "Should Be Equal To Planned Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) <= 0) {
                mbox("ERROR", "Weighed Qty", "Should Be Less than or Equal Zero");
                return false;
            } else if (ingredientText.getValue() == null || ingredientText.getValue() == '') {
                mbox("ERROR", "Ingredient", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!Ingredientflag) {
                mbox("ERROR", "Ingredient", "Please Enter the ingredient Name");
                return false;
            } else return true;
        }
        batchNoText.attachChange(function() {
            onitDataLoad();
            createweighing.setEnabled(true);
            var weighingLoad = {};
            weighingLoad.EntityName = "FinishedWeighing";
            weighingLoad.Condition = [{
                ColumnName: "BatchNo",
                Value: batchNoText.getValue()
            }];
            weighingLoad.schemaName = schemaPackName;
            weighingLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(weighingLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    if (returnValue.length > 0) createweighing.setEnabled(false);
                }
            });
            var batchNo = batchNoText.getValue();
            var operationName = CONTEXT_OBJECT.OperationName;
            if (batchNo != null && batchNo != '') {
                bomNameCombo.removeAllItems();
                var onChangeLoad = {};
                onChangeLoad.EntityName = "RuntimeUnitStatus";
                onChangeLoad.Match = {
                    UnitKey: {
                        UnitNumber: batchNo
                    },
                    Status: "UNIT_FINISHED"
                };
                onChangeLoad.Condition = [{
                    ColumnName: "CurrentOperationName",
                    Value: operationName
                }];
                onChangeLoad.Projection = {
                    QtyCreated: true,
                    UnitKey: {
                        OrderItemObj: {
                            BomKey: {
                                BomName: true,
                                BomRevision: true
                            }
                        }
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
                        for (var i = 0; i < returnValue.length; i++) bomNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].UnitKey.OrderItemObj.BomKey.BomName + "__" + returnValue[i].UnitKey.OrderItemObj.BomKey.BomRevision
                        }));
                        if (returnValue != null && returnValue.length > 0) {
                            try {
                                if (bomGlobal != null) bomNameCombo.setValue(bomGlobal);
                                else bomNameCombo.setValue(returnValue[0].UnitKey.OrderItemObj.BomKey.BomName + "__" + returnValue[0].UnitKey.OrderItemObj.BomKey.BomRevision);
                                lotQuantity = returnValue[0].QtyCreated;
                                bomNameCombo.fireChange(bomNameCombo.getValue());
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
            var bomName = bomNameCombo.getValue();
            var splitbomName = bomName.split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "BomItem";
            onChangeLoad.Condition = [{
                ColumnName: "BomKey.BomName",
                Value: splitbomName[0]
            }, {
                ColumnName: "BomKey.BomRevision",
                Value: splitbomName[1]
            }, ];
            onChangeLoad.Projection = {
                PartKey: {
                    PartName: true,
                    PartRevision: true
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
                    partNameCombo.removeAllItems();
                    for (var i = 0; i < returnValue.length; i++) partNameCombo.addItem(new sap.ui.core.ListItem({
                        text: returnValue[i].PartKey.PartName + "__" + returnValue[i].PartKey.PartRevision
                    }));
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            if (partNumberGlobal != null) partNameCombo.setValue(partNumberGlobal);
                            else partNameCombo.setValue(returnValue[0].PartKey.PartName + "__" + returnValue[0].PartKey.PartRevision);
                            partNameCombo.fireChange(partNameCombo.getValue());
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        partNameCombo.attachChange(function() {
            var partName = partNameCombo.getValue();
            var partSplit = partName.split("__");
            var bomSplit = bomNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "BomItem";
            onChangeLoad.Condition = [{
                ColumnName: "PartKey.PartName",
                Value: partSplit[0]
            }, {
                ColumnName: "PartKey.PartRevision",
                Value: partSplit[1]
            }, {
                ColumnName: "BomKey.BomName",
                Value: bomSplit[0]
            }, {
                ColumnName: "BomKey.BomRevision",
                Value: bomSplit[1]
            }, ];
            onChangeLoad.Projection = {
                PlannedQty: true,
                PartKey: {
                    UOM: true
                }
            };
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
                    if (returnValue[0].PartKey.UOM != null && returnValue[0].PartKey.UOM != '') {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        uomLabel.setText(returnValue[0].PartKey.UOM);
                    } else {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        uomLabel.setText("");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        weighingTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = weighingTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "OPEN") {
                addWeighing.setEnabled(true);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                approve.setEnabled(true);
                arraybatch = [];
                finishedWeighingId = data.getProperty("FinishedWeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = finishedWeighingId;
                var batchNo = data.getProperty("BatchNo", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                batchNoText.setValue(batchNo);
                batchNoText.fireChange(batchNoText.getValue());
                var bomName = data.getProperty("BomKey/BomName", selectedRowIndex);
                var bomRevision = data.getProperty("BomKey/BomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                var partNumber = data.getProperty("PartKey/PartName", selectedRowIndex);
                var partRevision = data.getProperty("PartKey/PartRevision", selectedRowIndex);
                partNumberGlobal = partNumber + "__" + partRevision;
                arraybatch[arraybatch.length] = partNumber;
                arraybatch[arraybatch.length] = data.getProperty("IngredientName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("EquipmentName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
            } else {
                addWeighing.setEnabled(false);
                approve.setEnabled(false);
                finishedWeighingId = null;
                partNumberGlobal = null;
                bomGlobal = null;
            }
        });
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText, createweighing);
        layoutUnit1.createRow(bomNameLabel, bomNameCombo, partNameLabel, partNameCombo);
        layoutUnit1.createRow(plannedQtyLabel, plannedQtyText, weighedQtyLabel, weighedQtyText, uomLabel);
        layoutUnit1.createRow(equipmentNameLabel, equipmentNameCombo, operatorNameLabel, operatorNameText);
        layoutUnit1.createRow(ingredientLabel, ingredientText);
        layoutUnit1.createRow(sampleLabel, addWeighing, printBatch, approve);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        layoutUnit1.createRow(serverResponseMLC);
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(weighingTable);
        layoutUnit1.createRow(selectedListBoxMLC1);
        selectedListBoxMLC.addContent(layoutUnit1);
        layoutUnit.createRow(selectedListBoxMLC);
        return layoutUnit;
    }
});