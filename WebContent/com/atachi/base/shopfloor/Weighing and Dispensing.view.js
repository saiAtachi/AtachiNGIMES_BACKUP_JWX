sap.ui.jsview("com.atachi.base.shopfloor.Weighing and Dispensing", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Weighing and Dispensing";
    },
    createContent: function(oController) {
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px'
        });
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['160px', '160px', '200px', '160px', '160px', '160px']
        });
        var weighingId = null;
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
        var remainingLabel = null;
        var remainingQtyText = null;
        var uomLabel = null;
        var weighedQtyLabel = null;
        var weighedQtyText = null;
        var ingredientLabel = null;
        var ingredientText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var lotQuantity = 0;
        var partBatchGlobal = null;
        var operationNameflag = false;
        var weighedQtyFlag = false;
        var batchQtyFlag = false;
        var plannedQtyFlag = false;
        var Ingredientflag = false;
        var grossQtyFlag = false;
        var tareQtyFlag = false;
        var RemainingQtyLabel = null;
        var remainingQtyText = null;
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
                "ColumnName": "ReceivingBatchNumber",
                "BindingAttribute": "ReceivingBatchNumber",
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
                "ColumnName": "GrossWeight",
                "BindingAttribute": "GrossWeight",
                "width": "50px"
            }, {
                "ColumnName": "TareWeight",
                "BindingAttribute": "TareWeight",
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
            WeighingId: true,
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
            TareWeight: true,
            GrossWeight: true,
            RecommendedWeight: true,
            ReceivingBatchNumber: true,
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
            text: "PartName:"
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
        RemainingQtyLabel = new sap.ui.commons.Label({
            text: "RemainingQty:"
        });
        remainingQtyText = new sap.ui.commons.TextField({
            tooltip: "Remaining Qty",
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
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (batchNoText.getValue() == "Select") {
                    mbox("ERROR", "BatchNo", "Please Select The BatchNo ");
                    return false
                } else {
                    createweighingandDispensing();
                }
            }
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
        var Printed = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: PrintedRecords
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var param = batchNoText.getValue();
                if (param == 'Select') {
                    mbox("WARNING", "Batch Number", "Please Select Batch Number");
                    return false;
                }
                if (validate()) {
                    updatePDFQuery('reset');
                    updatePDFQuery('update');
                    var pdfData = 'Weighing and Dispensing';
                    var dbdet = schemaPackName;
                    var dsdet = schemaPackName;
                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                    aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                    aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                    aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                    aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                    console.log('PDF URL:', aUrl1);
                    window.open(aUrl1);
                }
            }
        });

        function validate() {
            if (batchNoText.getValue() == null || batchNoText.getValue() == undefined || batchNoText.getValue() == '') {
                mbox("ERROR", "Lot Number", "Please Enter the Lot Number");
                return false;
            }
            return true;
        }

        function updatePDFQuery(oper) {
            var param = batchNoText.getValue();
            if (param != "") {
                var viewData = {};
                viewData.FormName = 'Weighing and Dispensing';
                viewData.QueryName = 'Weighing and Dispensing_Query';
                viewData.Operation = oper;
                viewData.paramVar = param;
                // start
                var problemUrl = "/" + schemaPackName + "/xsds/shopfloor/PDFQueryUpdate.xsjs?";
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    method: 'POST',
                    url: problemUrl,
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    async: false,
                    success: function(response) {
                        console.log("Entered into Success " + response);
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            oResult.setText(jqXHR.responseText);
                        }
                    }
                });
                // end
            } else {
                ServerResponse.setText("Please Enter Unit Number.");
            }
        }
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
                Status: "UNIT_QUEUED"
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
                success: function(data) {
                    batchNoText.removeAllItems();
                    var count = 0;
                    batchNoText.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var i = 0; i < data.length; i++) {
                        batchNoText.addItem(new sap.ui.core.ListItem({
                            text: data[i].UnitKey.UnitNumber
                        }));
                    }
                    if (data != null && data.length > 0) {
                        try {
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
                equiLoad.EntityName = "Weighing";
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
                        DispensingPrint = equip;
                        OrderData = equip;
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
                    for (var i = 0; i < equip.length; i++) {
                        equipmentNameCombo.addItem(new sap.ui.core.ListItem({
                            text: equip[i].EquipmentName
                        }));
                    }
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
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighingandDispensing.xsjs",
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
                        mbox("INFORMATION", "Weighing & Dispensing", data);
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
                                    var createJSONData = {};
                                    var data = {};
                                    data.WeighingId = weighingId;
                                    data.Status = "APPROVED";
                                    data.contentValue = "UPDATE";
                                    createJSONData.JSONEntityData = data;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighingandDispensing.xsjs",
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
        batchDialog.setModal(true);
        batchDialog.setTitle("Weighing and Dispensing");
        batchDialog.addButton(unitbuttonClose);
        batchDialog.setDefaultButton(unitbuttonClose);

        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("WeighingId:    " + arraybatch[0] + "\n" + "BatchNo:       " + arraybatch[1] + "\n" + "BomName:       " + arraybatch[2] + "\n" + "Part Name:   " + arraybatch[3] + "\n" + "IngredientName:" + arraybatch[4] + "\n" + "RecommendedWeight:" + arraybatch[5] + "\n" + "EquipmentName: " + arraybatch[6] + "\n" + "OperatorName:  " + arraybatch[7] + "\n");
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
                flag = ValidateBatchpart()
                if (flag) {
                    var weighingData = {};
                    var createJSONData = {};
                    weighingData.ContextId = CONTEXT_OBJECT.ContextId;
                    weighingData.batchNo = batchNoText.getValue();
                    weighingData.bomName = bomNameCombo.getValue();
                    weighingData.partName = partNameCombo.getValue();
                    weighingData.equipmentName = equipmentNameCombo.getValue();
                    weighingData.plannedQty = plannedQtyText.getValue();
                    weighingData.grossQty = grossQtyText.getValue();
                    weighingData.tareQty = tareQtyText.getValue();
                    weighingData.weighedQty = weighedQtyText.getValue();
                    weighingData.ingredient = ingredientText.getValue();
                    weighingData.receivingBatchNumber = partBatchCombo.getValue();
                    weighingData.contentValue = "ADD";
                    weighingData.WeighingId = weighingId;
                    createJSONData.JSONEntityData = weighingData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighingandDispensing.xsjs",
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
                            mbox("INFORMATION", "ISSUE MATERIAL", data);
                            onitDataLoad();
                            clearAllFields();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please Enter All the Batchs ");
                }
            } else {
                ServerResponse.setText("Please Enter All the Fields");
            }
        }

        function InputField() {
            if (batchNoText.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Batch No", ValidationMessages.ATA_0016_EMPTY);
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
            } else if (equipmentNameCombo.getValue() == '' || equipmentNameCombo.getValue() == null) {
                mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                return false
            } else if (operatorNameText.getValue() == '' || operatorNameText.getValue() == null) {
                mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (batchQtyText.getValue() == '' || batchQtyText.getValue() == null) {
                mbox("ERROR", "Batch Qty", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!tareQtyFlag) {
                mbox("ERROR", "Tare Qty", "Please Enter the Tare Qty");
                return false;
            } else if (!grossQtyFlag) {
                mbox("ERROR", "Gross Qty", "Please Enter the Gross Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) <= 0 && weighedQtyText.getValue() != null && weighedQtyText.getValue() != "") {
                mbox("ERROR", "Net Qty", "Please Enter the Net Quantity and Greater than zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(remainingQtyText.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Remaining Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Batch Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Equal To Planned Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) == 0) {
                mbox("ERROR", "Net Qty", "Should not be Equal to Zero");
                return false;
            } else return true;
        }

        function ValidateBatchpart() {
            var partBatch = partBatchCombo.getValue();
            var PartName = partNameCombo.getValue().split("_")[0];
            console.log("partBatch : : " + partBatch)
            console.log("PartName : : " + PartName)
            var viewData = {};
            viewData.EntityName = "MaterialMaster";
            viewData.Condition = [{
                ColumnName: "BatchNumber",
                Value: partBatch
            }, {
                ColumnName: "PartNumber",
                Value: PartName
            }] //{ColumnName : "AttributeValues",Value : "%"+partIdCombo.getValue()+"%",ConType:"like"}]
            viewData.Projection = {
                ExpiryDate: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                async: false,
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    var ExpiryDate = datavalue[0].ExpiryDate;
                    console.log("ExpiryDate" + ExpiryDate)
                    var todayDate = new Date(ExpiryDate);
                    console.log("todayDate" + todayDate)
                    var expTime = todayDate.getTime();
                    console.log("expTime :" + expTime);
                    var day = todayDate.getDate();
                    var month = todayDate.getMonth() + 1;
                    var year = todayDate.getFullYear();
                    if (day < 10) {
                        day = '0' + day;
                    }
                    if (month < 10) {
                        month = '0' + month;
                    }
                    var expdate = day + '/' + month + '/' + year;
                    console.log("expdate" + expdate);
                    var today = new Date()
                    var todayTime = today.getTime();
                    console.log("todayTime :: " + todayTime);
                    var todayday = today.getDate();
                    var todaymonth = today.getMonth() + 1;
                    var todayyear = today.getFullYear();
                    if (todayday < 10) {
                        todayday = '0' + todayday;
                    }
                    if (todaymonth < 10) {
                        todaymonth = '0' + todaymonth;
                    }
                    var date = todayday + '/' + todayday + '/' + todayyear;
                    console.log("datedate" + date);
                    if (expTime <= todayTime) {
                        mbox("ERROR", "Part Batch No", " Selected Part Batch No is Expired :: " + expdate);
                        flag = false;
                    } else {
                        flag = true;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return flag;
        }

        function ClearAll() {
            bomNameCombo.setValue("");
            partNameCombo.setValue("");
            partBatchCombo.setValue("");
            plannedQtyText.setValue("");
            batchQtyText.setValue("");
            grossQtyText.setValue("");
            tareQtyText.setValue("");
            equipmentNameCombo.setValue("");
            weighedQtyText.setValue("");
            operatorNameText.setValue("");
            ingredientText.setValue("");
            remainingQtyText.setValue("");
        }
        equipmentNameCombo.removeAllItems();
        batchNoText.attachChange(function() {
            if (batchNoText.getValue() == "Select") {
                ClearAll();
                createweighing.setEnabled(false);
                bomNameCombo.removeAllItems();
                partBatchCombo.removeAllItems();
                partNameCombo.removeAllItems();
                weighingTable.unbindRows();
                equipmentNameCombo.removeAllItems();
                Printed.setEnabled(false);
                printBatch.setEnabled(false);
                operatorNameText.removeAllItems();
            } else {
                Printed.setEnabled(true);
                printBatch.setEnabled(true);
                operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
                onInitLoad();
                onitDataLoad();
                createweighing.setEnabled(true);
                var weighingLoad = {};
                weighingLoad.EntityName = "Weighing";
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
                        Status: "UNIT_QUEUED"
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
                                } catch (e) {
                                    console.log("from", e);
                                }
                            }
                        }
                    });
                } else {
                    ServerResponse.setText("No BatchNo Found");
                }
            }
        });
        bomNameCombo.attachChange(function() {
            var bomName = this.getValue();
            console.log("BomName" + bomName);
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

        function clearAllFields() {
            plannedQtyText.setValue('');
            grossQtyText.setValue('');
            tareQtyText.setValue('');
            weighedQtyText.setValue('');
            batchQtyText.setValue('');
            remainingQtyText.setValue('');
            ingredientText.setValue('');
        }

        function bomNameComboFireChange() {
            var bomName = bomNameCombo.getValue();
            console.log("BomName" + bomName);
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
                            partNameComboFireChange();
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
        }
        partBatchCombo.attachChange(function() {
            var batchNumberValue = partBatchCombo.getValue();
            for (var index = 0; index < batchQuantity.length; index++) {
                if (batchQuantity[index].BatchNumber == batchNumberValue) {
                    batchQtyText.setValue(batchQuantity[index].ApprovedQuantity);
                    remainingQtyText.setValue(batchQuantity[index].TotalQuantity);
                    console.log("batchQtyText", batchQuantity);
                    console.log("remainingQtyText", remainingQtyText);
                    if (batchQuantity[index].UOM != '') {
                        batchQtyLabel.setText("Part Batch No:[" + batchQuantity[index].UOM + "]:");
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
                    if (returnValue[0].PartKey.UOM != null && returnValue[0].PartKey.UOM != '') {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        uomLabel.setText(returnValue[0].PartKey.UOM);
                    } else {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        uomLabel.setText("");
                    }
                    var onChangePartLoad = {};
                    onChangePartLoad.EntityName = "MaterialMaster";
                    onChangePartLoad.Condition = [{
                        ColumnName: "PartNumber",
                        Value: partSplit[0]
                    }, {
                        ColumnName: "PartRevision",
                        Value: partSplit[1]
                    }, {
                        ColumnName: "QCStatus",
                        Value: "AUTHORIZED"
                    }];
                    onChangePartLoad.Projection = {
                        BatchNumber: true,
                        ReceivedQuantity: true,
                        ApprovedQuantity: true,
                        TotalQuantity: true,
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
                                if (partBatchGlobal != null || partBatchGlobal != "") {
                                    partBatchCombo.setValue(partBatchGlobal);
                                    partBatchCombo.fireChange();
                                }
                                batchQtyText.setValue(returnAdd[0].ApprovedQuantity);
                                remainingQtyText.setValue(returnAdd[0].TotalQuantity);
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

        function partNameComboFireChange() {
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
                    if (returnValue[0].PartKey.UOM != null && returnValue[0].PartKey.UOM != '') {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.UOM + "]:");
                    } else {
                        plannedQtyText.setValue((returnValue[0].PlannedQty / 100) * lotQuantity);
                        uomLabel.setText("");
                    }
                    var onChangePartLoad = {};
                    onChangePartLoad.EntityName = "MaterialMaster";
                    onChangePartLoad.Condition = [{
                        ColumnName: "PartNumber",
                        Value: partSplit[0]
                    }, {
                        ColumnName: "PartRevision",
                        Value: partSplit[1]
                    }, {
                        ColumnName: "QCStatus",
                        Value: "AUTHORIZED"
                    }];
                    onChangePartLoad.Projection = {
                        BatchNumber: true,
                        ReceivedQuantity: true,
                        ApprovedQuantity: true,
                        TotalQuantity: true,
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
                                if (partBatchGlobal != null || partBatchGlobal != "") {
                                    partBatchCombo.setValue(partBatchGlobal);
                                    partBatchCombo.fireChange();
                                }
                                batchQtyText.setValue(returnAdd[0].ApprovedQuantity);
                                remainingQtyText.setValue(returnAdd[0].TotalQuantity);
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
        }
        weighingTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = weighingTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "OPEN") {
                addWeighing.setEnabled(true);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                approve.setEnabled(true);
                grossQtyText.setValue("");
                tareQtyText.setValue("");
                ingredientText.setValue("");
                weighedQtyText.setValue("");
                partBatchCombo.setEditable(true);
                partBatchCombo.setValue("");
                equipmentNameCombo.removeAllItems();
                onInitLoad();
                arraybatch = [];
                weighingId = data.getProperty("WeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = weighingId;
                var batchNo = data.getProperty("BatchNo", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                var bomName = data.getProperty("BomKey/BomName", selectedRowIndex);
                var bomRevision = data.getProperty("BomKey/BomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                console.log("Sampleeeeeeeeee" + bomGlobal);
                bomNameCombo.addItem(new sap.ui.core.ListItem({
                    text: bomGlobal
                }));
                bomNameComboFireChange();
                var partNumber = data.getProperty("PartKey/PartName", selectedRowIndex);
                var partRevision = data.getProperty("PartKey/PartRevision", selectedRowIndex);
                partNumberGlobal = partNumber + "__" + partRevision;
                arraybatch[arraybatch.length] = partNumber;
                arraybatch[arraybatch.length] = data.getProperty("IngredientName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("EquipmentName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                batchNoText.addItem(new sap.ui.core.ListItem({
                    text: data.getProperty("BatchNo", selectedRowIndex)
                }));
                operatorNameText.setValue(data.getProperty("ContextId/EmployeeName", selectedRowIndex));
            } else if (status == "ISSUED") {
                addWeighing.setEnabled(false);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                equipmentNameCombo.removeAllItems();
                approve.setEnabled(true);
                arraybatch = [];
                weighingId = data.getProperty("WeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = weighingId;
                var batchNo = data.getProperty("BatchNo", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                var bomName = data.getProperty("BomKey/BomName", selectedRowIndex);
                var bomRevision = data.getProperty("BomKey/BomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                console.log("Sampleeeeeeeeee" + bomGlobal);
                bomNameCombo.addItem(new sap.ui.core.ListItem({
                    text: bomGlobal
                }));
                bomNameComboFireChange();
                var partNumber = data.getProperty("PartKey/PartName", selectedRowIndex);
                var partRevision = data.getProperty("PartKey/PartRevision", selectedRowIndex);
                partNumberGlobal = partNumber + "__" + partRevision;
                arraybatch[arraybatch.length] = partNumber;
                arraybatch[arraybatch.length] = data.getProperty("IngredientName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("EquipmentName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                partBatchGlobal = data.getProperty("ReceivingBatchNumber", selectedRowIndex);
                equipmentNameCombo.addItem(new sap.ui.core.ListItem({
                    text: data.getProperty("EquipmentName", selectedRowIndex)
                }));
                partBatchCombo.addItem(new sap.ui.core.ListItem({
                    text: data.getProperty("ReceivingBatchNumber", selectedRowIndex)
                }));
                operatorNameText.setValue(data.getProperty("ContextId/EmployeeName", selectedRowIndex));
                grossQtyText.setValue(data.getProperty("GrossWeight", selectedRowIndex));
                weighedQtyText.setValue(data.getProperty("ActualWeight", selectedRowIndex));
                tareQtyText.setValue(data.getProperty("TareWeight", selectedRowIndex));
                ingredientText.setValue(data.getProperty("IngredientName", selectedRowIndex));
            } else {
                addWeighing.setEnabled(false);
                approve.setEnabled(false);
                weighingId = null;
                partNumberGlobal = null;
                bomGlobal = null;
            }
        });

        function PrintedRecords() {
            var WeighingDispensing = OrderData;
            var wipData = WeighingDispensing[0].BatchNo;
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body background=Lightblue>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Weighing and Dispensing</h2></center>');
            winprint.document.write("<table ><tr><td><B>Batch No :</B></td><td><u>" + wipData + "</td></tr></u></table>");
            var RecordWeighing = DispensingPrint;
            var table = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3></h3></tr>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BatchNo</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BomName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivingBatchNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperatorName</th>" + "</tr>";
            for (var i = 0; i < RecordWeighing.length; i++) {
                if (RecordWeighing[i].IngredientName != null && RecordWeighing[i].IngredientName != undefined) {
                    Ingredient = RecordWeighing[i].IngredientName
                } else {
                    Ingredient = "";
                }
                if (RecordWeighing[i].GrossWeight != null && RecordWeighing[i].GrossWeight != undefined) {
                    Gross = RecordWeighing[i].GrossWeight
                } else {
                    Gross = "";
                }
                if (RecordWeighing[i].TareWeight != null && RecordWeighing[i].TareWeight != undefined) {
                    Tare = RecordWeighing[i].TareWeight
                } else {
                    Tare = "";
                }
                if (RecordWeighing[i].ActualWeight != null && RecordWeighing[i].ActualWeight != undefined) {
                    Actual = RecordWeighing[i].ActualWeight
                } else {
                    Actual = "";
                }
                if (RecordWeighing[i].EquipmentName != null && RecordWeighing[i].EquipmentName != undefined) {
                    Equipment = RecordWeighing[i].EquipmentName
                } else {
                    Equipment = "";
                }
                if (RecordWeighing[i].ContextId.EmployeeName != null && RecordWeighing[i].ContextId.EmployeeName != undefined) {
                    Employee = RecordWeighing[i].ContextId.EmployeeName
                } else {
                    Employee = "";
                }
                if (RecordWeighing[i].BatchNo != null && RecordWeighing[i].BatchNo != undefined) {
                    Batch_No = RecordWeighing[i].BatchNo
                } else {
                    Batch_No = "";
                }
                if (RecordWeighing[i].BomKey.BomName != null && RecordWeighing[i].BomKey.BomName != undefined) {
                    Bom_Name = RecordWeighing[i].BomKey.BomName
                } else {
                    Bom_Name = "";
                }
                if (RecordWeighing[i].PartKey.PartName != null && RecordWeighing[i].PartKey.PartName != undefined) {
                    Part_Name = RecordWeighing[i].PartKey.PartName
                } else {
                    Part_Name = "";
                }
                if (RecordWeighing[i].ReceivingBatchNumber != null && RecordWeighing[i].ReceivingBatchNumber != undefined) {
                    Receiving_BatchNumber = RecordWeighing[i].ReceivingBatchNumber
                } else {
                    Receiving_BatchNumber = "";
                }
                if (RecordWeighing[i].RecommendedWeight != null && RecordWeighing[i].RecommendedWeight != undefined) {
                    Recommended_Weight = RecordWeighing[i].RecommendedWeight
                } else {
                    Recommended_Weight = "";
                }
                if (RecordWeighing[i].Status != null && RecordWeighing[i].Status != undefined) {
                    Status_Data = RecordWeighing[i].Status
                } else {
                    Status_Data = "";
                }
                table += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_No) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Bom_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ingredient) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Status_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee) + '</td>'
                '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText, createweighing);
        layoutUnit1.createRow(bomNameLabel, bomNameCombo, partNameLabel, partNameCombo);
        layoutUnit1.createRow(partBatchLabel, partBatchCombo, plannedQtyLabel, plannedQtyText);
        layoutUnit1.createRow(batchQtyLabel, batchQtyText, grossQtyLabel, grossQtyText);
        layoutUnit1.createRow(tareQtyLabel, tareQtyText, weighedQtyLabel, weighedQtyText, uomLabel);
        layoutUnit1.createRow(equipmentNameLabel, equipmentNameCombo, operatorNameLabel, operatorNameText);
        layoutUnit1.createRow(ingredientLabel, ingredientText, RemainingQtyLabel, remainingQtyText);
        layoutUnit1.createRow("");
        layoutUnit1.createRow(sampleLabel, addWeighing, printBatch, Printed, pdfButton);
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