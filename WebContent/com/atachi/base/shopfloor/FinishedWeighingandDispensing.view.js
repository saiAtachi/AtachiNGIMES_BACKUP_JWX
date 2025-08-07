sap.ui.jsview("com.atachi.base.shopfloor.FinishedWeighingandDispensing", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FinishedWeighingandDispensing";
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
        var weighingId 			= null;
        arraybatch 				= [];
        var batchQuantity 		= null;
        var weighedQtyFlag 		= false;
        var batchNoLabel 		= null;
        var batchNoText 		= null;
        var equipmentNameLabel 	= null;
        var equipmentNameCombo 	= null;
        var operatorNameLabel 	= null;
        var operatorNameText 	= null;
        var plannedQtyLabel 	= null;
        var plannedQtyText 		= null;
        var uomLabel 			= null;
        var weighedQtyLabel 	= null;
        var weighedQtyText 		= null;
        var sampleLabel 		= null;
        var partNumberGlobal 	= null;
        var bomGlobal 			= null;
        var lotQuantity 		= 0;
        var grossQtyLabel 		= null;
        var grossQtyText 		= null;
        var tareQtyLabel 		= null;
        var tareQtyText 		= null;
        var operationNameflag 	= false;
        var weighedQtyFlag 		= false;
        var batchQtyFlag 		= false;
        var plannedQtyFlag 		= false;
        var Ingredientflag 		= false;
        weighingCols = {
            "cols": [{
                "ColumnName"		: "Batch No",
                "BindingAttribute"	: "BatchNo",
                "width"				: "130px"
            }, {
                "ColumnName"		: "Recommended Weight",
                "BindingAttribute"	: "RecommendedWeight",
                "width"				: "130px"
            }, {
                "ColumnName"		: "Net Weight",
                "BindingAttribute"	: "NetWeight",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Gross Weight",
                "BindingAttribute"	: "GrossWeight",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Tare Weight",
                "BindingAttribute"	: "TareWeight",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Equipment Name",
                "BindingAttribute"	: "EquipmentName",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Status",
                "BindingAttribute"	: "Status",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Operator Name",
                "BindingAttribute"	: "OperatorName",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Gain",
                "BindingAttribute"	: "Gain",
                "width"				: "70px"
            }, {
                "ColumnName"		: "Loss",
                "BindingAttribute"	: "Loss",
                "width"				: "70px"
            }]
        };
        WEIGHING_PROJECTION = {
            FinishedWeighingId: true,
            BatchNo: true,
            ContextId: {
                EmployeeName: true
            },
            Status: true,
            EquipmentName: true,
            RecommendedWeight: true,
            GrossWeight: true,
            TareWeight: true,
            NetWeight: true,
            Loss: true,
            Gain: true
        };
        batchNoLabel = new sap.ui.commons.Label({
            text: "BatchNo:",
            required: true
        });
        batchNoText = new sap.ui.commons.DropdownBox({
            tooltip: "Batch No",
            editable: true
        });
        grossQtyLabel = new sap.ui.commons.Label({
            text: "GrossQty:",
            required: true
        });
        grossQtyText = new sap.ui.commons.TextField({
            tooltip: "GrossQty",
            change: function() {
                tareQtyText.setValue('');
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_214_INTEGER)) {
                    grossQtyFlag = false;
                    mbox("ERROR", "GrossQty", ValidationMessages.ATA_009_NUMERIC);
                    grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                } else if (currentValue.length > ValidationLimits.ATA_173_QTY_MAX_LENGTH) {
                	mbox("ERROR", "GrossQty", ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
                	grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                }else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "GrossQty", ValidationMessages.ATA_0016_EMPTY);
                    grossQtyFlag = false;
                }
                else {
                	grossQtyText.setValueState(sap.ui.core.ValueState.Success);
                    grossQtyFlag = true;
                }
            }
        });
        tareQtyLabel = new sap.ui.commons.Label({
            text: "TareQty:",
            required: true
        });
        tareQtyText = new sap.ui.commons.TextField({
            tooltip: "TareQty",
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_214_INTEGER)) {
                    tareQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_009_NUMERIC);
                } else if (currentValue.length > ValidationLimits.ATA_173_QTY_MAX_LENGTH)  {
                	mbox("ERROR", "TareQty", ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
                	this.setValueState(sap.ui.core.ValueState.Error);
                	tareQtyFlag = false;
                }
                else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0016_EMPTY);
                    this.setValueState(sap.ui.core.ValueState.Error);
                    tareQtyFlag = false;
                }
                else {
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

        function updatePDFQuery(oper) {
            var param = '';
            console.log('oper: ', oper);
            var viewData = {};
            viewData.FormName = 'Finished Weighing and Dispensing';
            viewData.QueryName = 'Finished Weighing_Query';
            viewData.Operation = oper;
            viewData.paramVar = param;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            var problemUrl = '/' + schemaPackName + '/xsds/shopfloor/PDFQueryUpdate.xsjs?';
            $.ajax({
                method: 'POST',
                url: problemUrl,
                contentType: "application/json",
                data: JSON.stringify(viewData),
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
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
        }
        equipmentNameLabel = new sap.ui.commons.Label({
            text: "EquipmentName:",
            required: true
        });
        equipmentNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "EquipmentName",
            editable: true,
            change : function(){
            	if(equipmentNameCombo.getValue() != 'Select') {
            		equipmentNameCombo.setValueState(sap.ui.core.ValueState.Success);
            	}
            }
        });
        operatorNameLabel = new sap.ui.commons.Label({
            text: "OperatorName:",
            required: true
        });
        operatorNameText = new sap.ui.commons.TextField({
            tooltip: "OperatorName",
            editable: false,
        });
        plannedQtyLabel = new sap.ui.commons.Label({
            text: "PlannedQty:",
            required: true
        });
        plannedQtyText = new sap.ui.commons.TextField({
            tooltip: "PlannedQty",
            editable: false
        });
        var PrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: printRecord
        });
        var PrintBatched = new sap.ui.commons.Button({
            text: "PrintBatchPrint",
            style: sap.ui.commons.ButtonStyle.Accept,
        })
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
        weighedQtyLabel = new sap.ui.commons.Label({
            text: "WeighedQty:",
            required: true
        });
        weighedQtyText = new sap.ui.commons.TextField({ editable: false });
        var addWeighing = new sap.ui.commons.Button({
            text: "Issue Material",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled : false,
            press: addweight
        });
        var printBatch = new sap.ui.commons.Button({
            text: "Print Batch",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled : false,
            press: batchPrint
        });
        var approve = new sap.ui.commons.Button({
            text: "Dispense",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addApproval
        });
        var weighingTable = new sap.ui.table.DataTable({
            title: "FinishedWeighing Table",
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                updatePDFQuery('reset');
                updatePDFQuery('update');
                var pdfData = 'Finished Weighing and Dispensing';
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
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
        onInitLoad();
        onitDataLoad();
        onitBatchLoad();
        function onitBatchLoad() {
        	
            batchNoText.removeAllItems();
            var operationName = CONTEXT_OBJECT.OperationName;
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "UNIT_FINISHED"
            };
            onChangeLoad.Condition = [{
                ColumnName: "NextOperationName",
                Value: "End"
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
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    batchNoText.removeAllItems();
                    var count = 0;
                    batchNoText.addItem(new sap.ui.core.ListItem({ text: "Select" }));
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

        function onitDataLoadQty() {
            if (batchNoText.getValue() != undefined) {
            	Clear();
                var weighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "RuntimeUnitStatus";
                equiLoad.Projection = { QtyCompleted: true };
                equiLoad.Match = {
                    UnitKey: { UnitNumber: batchNoText.getValue() }
                };
                equiLoad.schemaName = schemaPackName;
                equiLoad.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(equiLoad),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(equip) {
                        if (equip.length > 0) {
                            plannedQtyText.setValue(equip[0].QtyCompleted)
                        } else {
                            plannedQtyText.setValue('');
                        }
                    }
                });
            }
        }

        function onitDataLoad() {
            if (batchNoText.getValue() != undefined) {
                var weighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "FinishedWeighing";
                equiLoad.Projection = WEIGHING_PROJECTION;
                equiLoad.OrderBy 		= [ {ColumnName : "FinishedWeighingId",Desc:true}];
                equiLoad.schemaName = schemaPackName;
                equiLoad.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(equiLoad),
                    async: false,
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(equip) {
                        equiLoad.schemaName = schemaPackName;
                        equiLoad.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryLotLossGain.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(equiLoad),
                            async: false,
                            dataType: "json",
                            beforeSend: function(data1) { sap.ui.core.BusyIndicator.show(0); },
                            complete: function(data1) { sap.ui.core.BusyIndicator.hide(); },
                            success: function(equip1) {
                                console.log("data1", equip1);
                                var actualrows = [];
                                for (var i = 0; i < equip.length; i++) {
                                    var obj = {};
                                    if (equip1.length > 0) {
                                        for (var j = 0; j < equip1.length; j++) {
                                            if (equip1[j].LotNumber == equip[i].BatchNo) {
                                                obj.FinishedWeighingId = equip[i].FinishedWeighingId;
                                                obj.BatchNo = equip[i].BatchNo;
                                                obj.RecommendedWeight = equip[i].RecommendedWeight;
                                                obj.NetWeight = equip[i].NetWeight;
                                                obj.GrossWeight = equip[i].GrossWeight;
                                                obj.TareWeight = equip[i].TareWeight;
                                                obj.EquipmentName = equip[i].EquipmentName;
                                                obj.Status = equip[i].Status;
                                                obj.OperatorName = equip[i].ContextId.EmployeeName;
                                                console.log(equip1[j].LotNumber);
                                                console.log(equip1[j].TotalGain);
                                                console.log(equip1[j].TotalLoss);
                                                obj.Gain = equip1[j].TotalGain;
                                                obj.Loss = equip1[j].TotalLoss;
                                                break;
                                            } else {
                                                obj.FinishedWeighingId = equip[i].FinishedWeighingId;
                                                obj.BatchNo = equip[i].BatchNo;
                                                obj.RecommendedWeight = equip[i].RecommendedWeight;
                                                obj.NetWeight = equip[i].NetWeight;
                                                obj.GrossWeight = equip[i].GrossWeight;
                                                obj.TareWeight = equip[i].TareWeight;
                                                obj.EquipmentName = equip[i].EquipmentName;
                                                obj.Status = equip[i].Status;
                                                obj.OperatorName = equip[i].ContextId.EmployeeName;
                                                obj.Gain = 0;
                                                obj.Loss = 0;
                                            }
                                        }
                                    } else {
                                        obj.FinishedWeighingId = equip[i].FinishedWeighingId;
                                        obj.BatchNo = equip[i].BatchNo;
                                        obj.RecommendedWeight = equip[i].RecommendedWeight;
                                        obj.NetWeight = equip[i].NetWeight;
                                        obj.GrossWeight = equip[i].GrossWeight;
                                        obj.TareWeight = equip[i].TareWeight;
                                        obj.EquipmentName = equip[i].EquipmentName;
                                        obj.Status = equip[i].Status;
                                        obj.OperatorName = equip[i].ContextId.EmployeeName;
                                        obj.Gain = 0;
                                        obj.Loss = 0;
                                    }
                                    actualrows.push(obj);
                                }
                                WeigingPresentData = actualrows;
                                console.log("total data-->", actualrows);
                                weighingModel.setData({
                                    rowvalue: actualrows,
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
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(equiLoad),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(equip) {
                    console.log("sample", equip);
                    var obj = {};
                    obj.EquipmentName = "Select";
                    equip.splice(0, 0, obj);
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
                        url: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(eSignData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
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
                                    data.FinishedWeighingId = weighingId;
                                    data.Status = "APPROVED";
                                    data.contentValue = "UPDATE";
                                    createJSONData.JSONEntityData = data;
                                    
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    
                                    $.ajax({
                                        type: "POST",
                                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateFinishedWeighing.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(createJSONData),
                                        dataType: "json",
                                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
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
        batchDialog.setModal(true);
        batchDialog.setTitle("Finished Weighing and Dispensing");
        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("FinishedWeighing Id:    " + arraybatch[0] + "\n" + "Batch No:   " + arraybatch[1] + "\n" + "Recommended Weight:   " + arraybatch[2] + "\n" + "Equipment Name:   " + arraybatch[3] + "\n" + "Operator Name:" + arraybatch[4] + "\n");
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
                weighingData.equipmentName = equipmentNameCombo.getValue();
                weighingData.plannedQty = plannedQtyText.getValue();
                weighingData.weighedQty = weighedQtyText.getValue();
                weighingData.grossQty = grossQtyText.getValue();
                weighingData.tareQty = tareQtyText.getValue();
                weighingData.contentValue = "ADD";
                weighingData.FinishedWeighingId = weighingId;
                createJSONData.JSONEntityData = weighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateFinishedWeighing.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        weighingTable.clearSelection();
                        ServerResponse.setText(data);
                        onitBatchLoad();
                        onitDataLoad();
                        Clear();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Enter All the Fields");
            }
        }

        function Clear() {
            weighedQtyText.setValue("");
            tareQtyText.setValue("");
            tareQtyText.setValueState(sap.ui.core.ValueState.None)
            grossQtyText.setValue("");
            grossQtyText.setValueState(sap.ui.core.ValueState.None)
            plannedQtyText.setValue("");
            equipmentNameCombo.setValue("");
            operatorNameText.setValue("");
            equipmentNameCombo.setValue("");
            equipmentNameCombo.setValueState(sap.ui.core.ValueState.None)
        }

        function InputField() {
            if (batchNoText.getValue() == "Select") {
                mbox("ERROR", "BatchNo", "Please Select The BatchNo");
                batchNoText.setValueState(sap.ui.core.ValueState.Error);
                return false
            } else if (batchNoText.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Batch No", ValidationMessages.ATA_0016_EMPTY);
                batchNoText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (grossQtyText.getValue() == '' || grossQtyText.getValue() == null) {
                mbox("ERROR", "	GrossQty", ValidationMessages.ATA_0016_EMPTY);
                grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }else if (!grossQtyText.getValue().match(ValidationRegex.ATA_214_INTEGER)) {
                mbox("ERROR", "GrossQty", ValidationMessages.ATA_009_NUMERIC);
                grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            else if (grossQtyText.getValue().length > ValidationLimits.ATA_173_QTY_MAX_LENGTH) {
            	mbox("ERROR", "GrossQty", ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
            	grossQtyText.setValueState(sap.ui.core.ValueState.Error);
            	return false;
            }
            else if (tareQtyText.getValue() == '' || tareQtyText.getValue() == null) {
                mbox("ERROR", "TareQty", ValidationMessages.ATA_0016_EMPTY);
                tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!tareQtyText.getValue().match(ValidationRegex.ATA_214_INTEGER)) {
                mbox("ERROR", "Tare Qty", ValidationMessages.ATA_009_NUMERIC);
                tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            else if (tareQtyText.getValue().length > ValidationLimits.ATA_173_QTY_MAX_LENGTH) {
            	mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
            	tareQtyText.setValueState(sap.ui.core.ValueState.Error);
            	return false;
            }
            else if (parseFloat(weighedQtyText.getValue()) == 0) {
                mbox("ERROR", "Weighed Qty", "Should not be Equal to Zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) {
                mbox("ERROR", "Weighed Qty", "Weighed Qty Should be equals to PlannedQty");
                return false;
            } else if (equipmentNameCombo.getValue() == "Select") {
                mbox("ERROR", "Equipment Name", "Please Select The Equipment Name");
                equipmentNameCombo.setValueState(sap.ui.core.ValueState.Error);
                return false
            } else if (equipmentNameCombo.getValue() == '' || equipmentNameCombo.getValue() == null) {
                mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                equipmentNameCombo.setValueState(sap.ui.core.ValueState.Error);
                return false
            } else if (operatorNameText.getValue() == '' || operatorNameText.getValue() == null) {
                mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) == 0) {
                mbox("ERROR", "Weighed Qty", "Should not be Equal to Zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) {
                mbox("ERROR", "Weighed Qty", "Weighed Qty Should be equals to PlannedQty");
                return false;
            }
            else return true;
        }
        batchNoText.attachChange(function() {
            if (batchNoText.getValue() == "Select") {
                Clear();
            } else {
            	batchNoText.setValueState(sap.ui.core.ValueState.Success);
            	 addWeighing.setEnabled(true)
            	ServerResponse.setText("");
                operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
                onitDataLoadQty();
                
            }
        });
        weighingTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = weighingTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "OPEN" || status == "ISSUED") {
                approve.setEnabled(true);
                printBatch.setEnabled(true);
                addWeighing.setEnabled(false)
                arraybatch = [];
                weighingId = data.getProperty("FinishedWeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = weighingId;
                console.log("Sampleeeeeeeeee" + bomGlobal);
                arraybatch[arraybatch.length] = data.getProperty("BatchNo", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("EquipmentName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("OperatorName", selectedRowIndex);
            } else {
                approve.setEnabled(false);
                printBatch.setEnabled(false);
                weighingId = null;
            }
        });
        function printRecord() {
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;} @page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body background=Lightblue>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Finished Weighing and Dispensing</h2></center>');
            var WeigingPresent = WeigingPresentData;
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3></h3></tr>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BatchNo</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>NetWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperatorName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gain</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Loss</th>" + "</tr>";
            for (var i = 0; i < WeigingPresent.length; i++) {
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].BatchNo) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].RecommendedWeight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].NetWeight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].GrossWeight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].TareWeight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].EquipmentName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].OperatorName) //WeigingPresent[i].ContextId.EmployeeName
                    + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].Gain) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (WeigingPresent[i].Loss) + '</td>' + '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText);
        layoutUnit1.createRow(plannedQtyLabel, plannedQtyText, grossQtyLabel, grossQtyText);
        layoutUnit1.createRow(tareQtyLabel, tareQtyText, weighedQtyLabel, weighedQtyText);
        layoutUnit1.createRow(equipmentNameLabel, equipmentNameCombo, operatorNameLabel, operatorNameText);
        layoutUnit1.createRow('');
        layoutUnit1.createRow(sampleLabel, addWeighing, printBatch, pdfButton, PrintButton);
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