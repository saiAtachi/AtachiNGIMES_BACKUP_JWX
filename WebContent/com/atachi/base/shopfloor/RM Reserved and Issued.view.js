sap.ui.jsview("com.atachi.base.shopfloor.RM Reserved and Issued", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.RM Reserved and Issued";
    },
    createContent: function(oController) {
        console.log('Screen: RM Reserved and Issues');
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
        var lotDropdown=null;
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
        var OperatorName = null;
        var operationNameflag = false;
        var weighedQtyFlag = false;
        var batchQtyFlag = false;
        var plannedQtyFlag = false;
        var continuecheckflag = false;
        var flag = false;
        var grossQtyFlag = false;
        var tareQtyFlag = false;
        var pdfParm = null;
        var fgordrNmbr='';
        var sfgordrNmbr = '';
        var selctedOrdrNmbr = '';
        var testjson={};
        //var selectedarray=[];
        weighingCols = {
            "cols": [{
                "ColumnName": "Plan Order No",
                "BindingAttribute": "PlanOrder",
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
                "width": "170px"
            }, {
                "ColumnName": "Ingredient",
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
                PartRevision: true,
                UOM: true
            },
            PlanOrder: true,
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
            text: "Plan Order No:",
            required: true
        });
        batchNoText = new sap.ui.commons.DropdownBox({
            tooltip: "Plan Order No",
            editable: true,
            change: function() {
            	unitDatavalue1=[];
                loadLOTs(batchNoText.getValue());
            }
        });
        lotDropdown = new sap.ui.commons.DropdownBox({
            tooltip: "Plan Order No",
            editable: true,
            change: function() {
            	////alert("FG number is"+testjson[lotDropdown.getValue()]);
            	onitDataLoad();
            	 var weighingLoad = {};
                 weighingLoad.EntityName = "Weighing";
                 weighingLoad.Projection = WEIGHING_PROJECTION;
                 weighingLoad.Condition = [{
                     ColumnName: "PlanOrder",
                     Value: batchNoText.getValue()
                 },{
                     ColumnName: "BatchNo",
                     Value: lotDropdown.getValue()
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
                         if (returnValue.length > 0) {
                         	////alert("in lotDropdown");
                             createweighing.setEnabled(false);
                         }else{
                        	 createweighing.setEnabled(true);
                         }
                     }
                 });
            }
        });
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        bomNameLabel = new sap.ui.commons.Label({
            text: "BomName:"
        });
        bomNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Bom Name",
            editable: false
        });
        partNameLabel = new sap.ui.commons.Label({
            text: "PartName:",
            required: true
        });
        partNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Name",
            enabled: true
        });
        partBatchLabel = new sap.ui.commons.Label({
            text: "Part Batch No:",
            required: true
        });
        partBatchCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Batch No",
            editable: true
        });
        equipmentNameLabel = new sap.ui.commons.Label({
            text: "EquipmentName:",
            required: true
        });
        equipmentNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "EquipmentName",
            editable: true,
            change: function() {
                this.setValueState(sap.ui.core.ValueState.None);
            }
        });
        operatorNameLabel = new sap.ui.commons.Label({
            text: "OperatorName:"
        });
        operatorNameText = new sap.ui.commons.TextField({
            tooltip: "OperatorName",
            editable: false,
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
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    grossQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "GrossQty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (!currentValue.match(ValidationRegex.ATA_213_FLOAT)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "GrossQty", ValidationMessages.ATA_0109_QTY_LENGTH_MAX_ERROR);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "GrossQty", ValidationMessages.ATA_0016_EMPTY);
                    grossQtyFlag = false;
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    grossQtyFlag = true;
                }
            }
        });
        tareQtyLabel = new sap.ui.commons.Label({
            text: "TareQty:",
            required: true
            
        });

        function isFloat(n) {
            return Number(n) === n && n % 1 !== 0;
        }
        tareQtyText = new sap.ui.commons.TextField({
            tooltip: "TareQty",
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    tareQtyFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (!currentValue.match(ValidationRegex.ATA_213_FLOAT)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "TareQty", ValidationMessages.ATA_0109_QTY_LENGTH_MAX_ERROR);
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
                        if (isFloat(netQuantity)) {
                            console.log('Is Float-->' + netQuantity);
                            var arr = netQuantity.toString().split('.')[1];
                            console.log("arr.length" + arr.length);
                            if (parseInt(arr.length) > 2) {
                                console.log("Inside")
                                var multi = Math.pow(10, 3);
                                netQuantity = (Math.round(netQuantity * multi).toFixed(3 + 1) / multi);
                                console.log("netQuantity" + netQuantity);
                            }
                        }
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
        remainingLabel = new sap.ui.commons.Label({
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
                    mbox("ERROR", "Plan Order No", "Please Select The Plan Order No");
                    return false;
                } else if(lotDropdown.getValue()=="" || lotDropdown.getValue()=="Select"){
                	 mbox("ERROR", "LOT Number", "Please Select The LOT Number");
                     return false;
                }else {
                	
                	if(!isLotCreated()){
                		mbox("", "Work Order", "Please Create A LOT Number.");
                	}else{
                    createweighingandDispensing();
                	}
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
            enabled: false,
            press: batchPrint
        });
        var Printer = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: PrintRecords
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
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var param = batchNoText.getValue();
                if (param == 'Select') {
                    mbox("WARNING", "Batch Number", "Please Select Batch Number");
                    return false;
                }
                updatePDFQuery('reset');
                updatePDFQuery('update');
                var pdfData = 'RM Reserved and Issued';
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
        ////////////////////////////////////////////////////////////////////
        var unitDatavalue1=[];
        function loadLOTs(ponumber){/*

        	
        	alert("in");
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            console.log('orderNumber in loadLOTs: ', ponumber);
            viewData.Match = {
                UnitKey: {
                    OrderItemObj: {
                        OrderKey: {
                            OrderNumber: ponumber
                        }
                    }
                }
            };
            viewData.Projection = UNIT_HISTORY_PRO;
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    unitNumberBtn.setEnabled(true);
                    FGLotHistoryTablePrint = unitDatavalue;
                    console.log("unitDatavalue", unitDatavalue);
                    alert(unitDatavalue.length);
                    unitDatavalue1.push(unitDatavalue[0]);
                    FGLotHistoryModel.setData({
                        rowvalue: unitDatavalue1,
                        LOTHistoryCols: LOTHistoryCols
                    });
                    FGLotHistoryTable.setModel(FGLotHistoryModel);
                    FGLotHistoryTable.bindAggregation("columns", "/LOTHistoryCols/cols", function(sId, oContext) {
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
                    FGLotHistoryTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        
        */
        	
        

        	
        	////alert("onChangeUnitNumber");
             var viewData = {};
            viewData.EntityName = "WorkOrderApprovalStatus";
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }, {
                ColumnName: "ModifiedTime"
            }];
            if (ponumber != null && ponumber != '') viewData.Match = {
                PlannedOrderNumber: {
                    PlanOrderNumber: ponumber
                }
            };
            viewData.OrderBy = [{
                ColumnName: "PlannedOrderNumber.PlanOrderNumber",
                Desc: false
            }];
            viewData.Projection = {
                    OrderNumber: true,
                    PartName: true,
                    PartRevision: true,
                    Approver: true,
                    CreationTime: true,
                    ModifiedTime: true,
                    Status: true,
                    Originator: true,
                    PlannedOrderNumber: {
                        PlanOrderNumber: true,
                        Description: true,
                        Shift: true,
                        FactoryKey: {
                            FactoryName: true
                        },
                        CustomerKey: {
                            CustomerName: true
                        }
                    }
                };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                //async: false,
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    console.log("PONumber : ", ponumber);
                    console.log("Plan Order History Table Data: ", unitDatavalue);
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        planOrdrHistory = unitDatavalue;
                        console.log("PONumber : ", ponumber);
                        if (ponumber != null && ponumber != '') {
                            console.log("Plan Order History Table Data: ", unitDatavalue);
                            if (unitDatavalue != null && unitDatavalue.length > 0) {
                                
                                fgordrNmbr = '';
                                sfgordrNmbr = '';
                                selctedOrdrNmbr = '';
                                for (var i = 0; i < unitDatavalue.length; i++) {
                                    console.log("Inside for: ", unitDatavalue[i].OrderNumber);
                                    if (unitDatavalue[i].OrderNumber != null && unitDatavalue[i].OrderNumber != undefined && unitDatavalue[i].OrderNumber != '' && unitDatavalue[i].OrderNumber.startsWith("FG")) {
                                        console.log('In FG if');
                                        console.log("FG No's are",unitDatavalue[i].OrderNumber);
                                        
                                        if (i == 0 || fgordrNmbr == '') {
                                            fgordrNmbr = unitDatavalue[i].OrderNumber;
                                        }
                                        /*if (selctedOrdrNmbr != null && selctedOrdrNmbr != '' && selctedOrdrNmbr != undefined) {
                                            selctedOrdrNmbr = selctedOrdrNmbr + '\',\'' + unitDatavalue[i].OrderNumber;
                                        }*/ else {
                                        	fgordrNmbr = fgordrNmbr+","+unitDatavalue[i].OrderNumber;
                                        }
                                        //SFGLotHistoryTablePrint = null;
                                        FGLOTHistory(unitDatavalue[i].OrderNumber);
                                    } else if (unitDatavalue[i].OrderNumber != null && unitDatavalue[i].OrderNumber != undefined && unitDatavalue[i].OrderNumber != '' && unitDatavalue[i].OrderNumber.startsWith("SFG")) {
                                        console.log('In SFG if');
                                        /*if (i == 0 || sfgordrNmbr == '') {
                                            sfgordrNmbr = unitDatavalue[i].OrderNumber;
                                        }
                                        //FGLotHistoryTablePrint = null;
                                        //SFGLOTHistory(unitDatavalue[i].OrderNumber);
                                        selctedOrdrNmbr = unitDatavalue[i].OrderNumber;*/
                                        
                                    }
                                }
                               console.log("fgordrNmbr; ", fgordrNmbr);
                                //console.log("sfgordrNmbr; ", sfgordrNmbr);
                            } else {
                                //ordrNmbrVar = unitDatavalue.OrderNumber;
                                //console.log("ordrNmbrVar :", ordrNmbrVar);
                            }
                            //console.log("selctedOrdrNmbr :-->", selctedOrdrNmbr);
                        };
                        /*var unitHistoryModel = new sap.ui.model.json.JSONModel();
                        unitHistoryModel.setData({
                            rowvalue: unitDatavalue,
                            planHistoryCols: planHistoryCols
                        });
                        wipUnitHistoryTable.setModel(unitHistoryModel);
                        wipUnitHistoryTable.bindAggregation("columns", "/planHistoryCols/cols", function(sId, oContext) {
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
                        wipUnitHistoryTable.bindRows("/rowvalue");*/
                    } else {
                        //ServerResponse.setText("Invalid Plan Order Number");
                        //clearallFields();
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    //if (response.responseText.indexOf('<html>') == -1) 
                }
            });
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        }
        
        
        function FGLOTHistory(ponumber){
        	////alert("entered");
        	var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            console.log('orderNumber in FGLOTHistory: ', ponumber);
            viewData.Match = {
                UnitKey: {
                    OrderItemObj: {
                        OrderKey: {
                            OrderNumber: ponumber
                        }
                    }
                }
            };
            viewData.Projection = {
                    UnitKey: {
                        UnitNumber: true,
                        OrderItemObj: {
                            OrderItemNumber: true,
                            OrderKey: {
                                OrderNumber: true,
                                PlannedCompletionDate: true,
                            }
                        }
                    },
                    CurrentOperationName: true,
                    QtyCreated: true,
                    QtyStarted: true,
                    QtyCompleted: true,
                    WorkFlowName: true,
                    Status: true,
                    CreationTime: true,
                    ProcessedAs: true,
                    SelfProcessingAllowed: true,
                    Transactions: {
                        EmployeeId: true,
                        EquipmentName: true,
                        ProductionLine: true,
                    }
                };
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            ////alert("Befor AJAX");
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                success: function(unitDatavalue) {
                    
                   
                    console.log("unitDatavalue", unitDatavalue);
                    var lotnumber =  unitDatavalue[0].UnitKey.UnitNumber;
                    testjson[lotnumber]=ponumber;
                    console.log("jjjjjjjjjj",testjson[lotnumber]);
                    //testjson.
                    console.log("Unit no iss",unitDatavalue[0].UnitKey.UnitNumber);
                    ////alert(unitDatavalue.length);
                    unitDatavalue1.push(unitDatavalue[0]);
                    lotDropdown.removeAllItems();
                    lotDropdown.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var i = 0; i < unitDatavalue1.length; i++) {
                    	lotDropdown.addItem(new sap.ui.core.ListItem({
                            text: unitDatavalue1[i].UnitKey.UnitNumber
                        }));
                    }
                   
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        
        
       /* for (var i = 0; i < unitDatavalue1.length; i++) {
        	lotDropdown.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
        	lotDropdown.addItem(new sap.ui.core.ListItem({
                text: unitDatavalue1[i].UnitKey.UnitNumber
            }));
        }*/
        
        ///////////////////////////////////////////////////////////////////
        onitDataLoad();
        onitBatchLoad();
        addWeighing.setEnabled(false);

        function onitBatchLoad() {
        	
            ////createweighing.setEnabled(false);
            var operationName = CONTEXT_OBJECT.OperationName;
            var onChangeLoad = {};
            onChangeLoad.EntityName = "PlanOrder";
            /*onChangeLoad.Condition = [{
                ColumnName: "Status",
                Value: ['Open', 'Modified'],
                ConType: "in"
            }];*/
           /* onChangeLoad.Condition = [{
                ColumnName: "Status",
                Value: "Inprogress",
            }, {
                ColumnName: "Status",
                Value: "Open",
                ConType: "or"
            }];*/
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
                async: false,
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
                            text: data[i].PlanOrderNumber
                        }));
                    }
                    if (data != null && data.length > 0) {
                        try {
                            console.log('pdfParm 22', pdfParm);
                            console.log('pdfParm 22', data[0].PlanOrderNumber);
                            batchNoTextFireChange();
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                }
            });
        }

        function updatePDFQuery(oper) {
            var param = batchNoText.getValue();
            console.log('oper: ', oper);
            if (param != "") {
                var viewData = {};
                viewData.FormName = 'RM Reserved and Issued';
                viewData.QueryName = 'RM Reserved and Issued_Query';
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

        function onitDataLoad() {
            if (batchNoText.getValue() != undefined) {
                var weighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "Weighing";
                equiLoad.Projection = WEIGHING_PROJECTION;
                equiLoad.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: batchNoText.getValue()
                },{
                    ColumnName: "BatchNo",
                    Value: lotDropdown.getValue()
                }];
                equiLoad.schemaName = schemaPackName;
                equiLoad.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(equiLoad),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(equip) {
                        //code
                        RecordsPrint = equip;
                        WinPrint = equip;
                        console.log("w", RecordsPrint);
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
            ////createweighing.setEnabled(false);
        }

        function onInitLoad() {/*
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
                async: false,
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
        */
        	
        	  var part = bomNameCombo.getValue();
              console.log("part" + part)
              var partname = part.split('_')[1];
              console.log("partname" + partname)
             
              var partLoad = {};
             /* partLoad.EntityName = "Part";
              partLoad.Condition = [{
                  ColumnName: "PartName",
                  Value: partname,
              }];
              partLoad.Projection = {
                SpecificationName: {
                      SpecificationName: true,
                      WorkFlowName: {
                          WorkflowName: true
                      },
                      ProductionLineObject: {
                          ProductionLineName: true
                      },
                      BomName: {
                          BomName: true,
                          BomRevision: true
                      }
                  }
              };*/
              
              
              partLoad.EntityName = "PlanOrder";
              partLoad.Condition = [{
                  ColumnName: "PlanOrderNumber",
                  Value: batchNoText.getValue(),
              }];
              partLoad.Projection = {
            		  Product: {
            			  PartName: true,
                      
                  }
              };
              
              
              
              partLoad.schemaName = schemaPackName;
              partLoad.cdsName    = cdsName;
              
              $.ajax({
                  type: "POST",
                  url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                  contentType: "application/json",
                  data: JSON.stringify(partLoad),
                  dataType: "json",
                  async: false,
                  beforeSend: function(data) {
                      sap.ui.core.BusyIndicator.show(0);
                  },
                  complete: function(data) {
                      sap.ui.core.BusyIndicator.hide();
                  },
                  success: function(data) {
                      if (data != "") {
                          
                          if (data.length > 0) {/*
                              for (i = 0; i < selectpartData.length; i++) {
                                  poflag = true;
                                  var parttype = selectpartData[i].PartType;
                                  var speName = selectpartData[i].SpecificationName.SpecificationName;
                                  var Production = selectpartData[i].SpecificationName.ProductionLineObject.ProductionLineName;
                                  var work_flow = selectpartData[i].SpecificationName.WorkFlowName.WorkflowName
                                  if (parttype == 'PRODUCT') {
                                      orderNumberTF.setValue("FG-" + "XXXXXXXX");
                                      partType = "FG";
                                  } else {
                                      orderNumberTF.setValue("SFG-" + "XXXXXXXX");
                                      partType = "SFG";
                                  }
                                  spNameTF.setValue(speName);
                                  workflowNameTF.setValue(work_flow);
                                  plNameTF.setValue(Production);
                              }
                          */
                        	 /* var Production = selectpartData[0].SpecificationName.ProductionLineObject.ProductionLineName;
                        	  console.log("production line isss",Production);*/
                        	  
                        	  
                        	  
                        	  var productionLoad = {};
                        	  productionLoad.EntityName = "Part";
                              productionLoad.Condition = [{
                                   ColumnName: "PartName",
                                   Value: data[0].Product.PartName,
                               }];
                              productionLoad.Projection = {
                                 SpecificationName: {
                                       SpecificationName: true,
                                       WorkFlowName: {
                                           WorkflowName: true
                                       },
                                       ProductionLineObject: {
                                           ProductionLineName: true
                                       },
                                       BomName: {
                                           BomName: true,
                                           BomRevision: true
                                       }
                                   }
                               };
                               
                              productionLoad.schemaName = schemaPackName;
                              productionLoad.cdsName    = cdsName;
                        	  
                              $.ajax({
                                  type: "POST",
                                  url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                  contentType: "application/json",
                                  data: JSON.stringify(productionLoad),
                                  dataType: "json",
                                  async: false,
                                  beforeSend: function(data) {
                                      sap.ui.core.BusyIndicator.show(0);
                                  },
                                  complete: function(data) {
                                      sap.ui.core.BusyIndicator.hide();
                                  },
                                  success: function(pldata) {
                                	  
                                	  
                                	  var Production = pldata[0].SpecificationName.ProductionLineObject.ProductionLineName;
                                	  console.log("production line isss",Production);
                                	  
                                	  
                                	  

                                      var viewData = {};
                                      viewData.EntityName = "ConfigurationValues";
                                      viewData.Condition = [{
                                          ColumnName: "ConfigurationName",
                                          Value: configNameGlobal,
                                          ConType: "and"
                                      }, {
                                          ColumnName: "EntityName",
                                          Value: Production,
                                          ConType: "and"
                                      }];
                                      viewData.Projection = {
                                          AttributeValues: true,
                                      };
                                      viewData.schemaName = schemaPackName;
                                      viewData.cdsName    = cdsName;
                                      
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
                                          success: function(data) {
                                              if (data != null && data.length > 0) {
                                                  var equipmentArray = [];
                                                  var equipmentJSONData = {};
                                                  var eqArray = [];
                                                  var workCenters = data[0].AttributeValues;
                                                  var workCentersArr = workCenters.split(";")
                                                  for (var index = 0; index < (workCentersArr.length - 1); index++) {
                                                      if (workCentersArr[index] != "") {
                                                          var eqData = {};
                                                          eqData.EntityName = "ConfigurationValues";
                                                          eqData.Condition = [{
                                                              ColumnName: "ConfigurationName",
                                                              Value: configNameGlobal,
                                                              ConType: "and"
                                                          }, {
                                                              ColumnName: "EntityName",
                                                              Value: workCentersArr[index],
                                                              ConType: "and"
                                                          }];
                                                          eqData.Projection = {
                                                              AttributeValues: true,
                                                              EntityName: true,
                                                          };
                                                          eqData.schemaName = schemaPackName;
                                                          eqData.cdsName    = cdsName;
                                                          
                                                          $.ajax({
                                                              type: "POST",
                                                              url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                                              contentType: "application/json",
                                                              data: JSON.stringify(eqData),
                                                              dataType: "json",
                                                              beforeSend: function(data) {
                                                                  sap.ui.core.BusyIndicator.show(0);
                                                              },
                                                              complete: function(data) {
                                                                  sap.ui.core.BusyIndicator.hide();
                                                              },
                                                              success: function(eqValue) {
                                                                  if (eqValue != null && eqValue.length > 0) {
                                                                      var equipments = eqValue[0].AttributeValues;
                                                                      var equipmentsArr = equipments.split(";")
                                                                      for (var indexDCS = 0; indexDCS < (equipmentsArr.length - 1); indexDCS++) {
                                                                          if (equipmentsArr[indexDCS] != "" && equipmentArray.indexOf(equipmentsArr[indexDCS]) == -1) {
                                                                              equipmentArray[equipmentArray.length] = equipmentsArr[indexDCS];
                                                                              var newData = {};
                                                                              newData.WorkCenter = eqValue[0].EntityName;
                                                                              newData.Equipment = equipmentsArr[indexDCS];
                                                                              eqArray[eqArray.length] = newData;
                                                                          }
                                                                      }
                                                                  }
                                                                  
                                                                 /* if (index == (workCentersArr.length - 1)) {
                                                                      var eqModel = new sap.ui.model.json.JSONModel();
                                                                      eqModel.setData(equipmentJSONData);
                                                                      workCenterEquipmentTable.setModel(eqModel);
                                                                      workCenterEquipmentTable.bindRows("/rows");
                                                                  }*/
                                                              
                                                                  console.log("eqArray",eqArray);
                                                                  if(eqArray[0].Equipment!="Select"){
                                                                	  var obj={};
                              										obj.Equipment="Select";
                              										eqArray.splice(0, 0,obj);
                                                                  }
                                                                  
                                                                  equipmentNameCombo.removeAllItems();
                                                               
                                                                  for (var i = 0; i < eqArray.length; i++) {
                                                                      equipmentNameCombo.addItem(new sap.ui.core.ListItem({
                                                                          text: eqArray[i].Equipment
                                                                      }));
                                                                  }
                                                              }
                                                              
                                                          });
                                                      }
                                                     
                                                  }
                                                 
                                              }
                                              
                                          }
                                      });
                                  
                                	  
                                	  
                                	  
                                  }
                              });
                                  }
                        	  
                       
                          }
                      }
                  
              });
        
        
        
        
        }
        createweighing.setEnabled(true);

        function createweighingandDispensing() {
            addWeighing.setEnabled(true);
            ////createweighing.setEnabled(false);
            if (batchNoText.getValue() != null && batchNoText.getValue() != '') {
                var weighingData = {};
                var createJSONData = {};
                var viewData = {};
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                //*********************getLotQty*************************************
                $.ajax({
                    type: "POST",
                    async: false,
                    data: JSON.stringify(viewData),
                    ////url: "/" + schemaPackName + "/xsds/shopfloor/getLotQuantity.xsjs?pId=" + batchNoText.getValue(),
                    url: "/" + schemaPackName + "/xsds/shopfloor/getLotQuantity.xsjs?pId=" + testjson[lotDropdown.getValue()],
                    contentType: "application/json",
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        console.log("Result Lot QTY==>", data);
                        weighingData.ContextId = CONTEXT_OBJECT.ContextId;
                        weighingData.batchNo = batchNoText.getValue();
                        weighingData.bomName = bomNameCombo.getValue();
                        weighingData.Type = "Plan Order Drive";
                        weighingData.contentValue = "NEW";
                        ////rajesh
                        weighingData.lotnumber=lotDropdown.getValue();
                        //weighingData.equipmentName = equipmentNameCombo.getValue();
                        weighingData.equipmentName = "";
                        if (data != null) {
                            weighingData.LotQuantity = data;
                        } else {
                            weighingData.LotQuantity = lotQuantity;
                        }
                        createJSONData.JSONEntityData = weighingData;
                        createJSONData.schemaName = schemaPackName;
                        createJSONData.cdsName = cdsName;
                       $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighing.xsjs",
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
                                ////createweighing.setEnabled(false);
                                mbox("SUCCESS", "Weighing And Dispensing", data);
                                onitDataLoad();
                            }
                        });
                    }
                });
                //*******************************************************************
            } else {
                ServerResponse.setText("Please Enter the Batch No");
            }
        }

        function clearAllFields() {
            plannedQtyText.setValue('');
            grossQtyText.setValue('');
            tareQtyText.setValue('');
            weighedQtyText.setValue('');
            batchQtyText.setValue('');
            remainingQtyText.setValue('');
            ingredientText.setValue('');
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
                                    data.WeighingId = weighingId;
                                    data.Status = "APPROVED";
                                    data.contentValue = "UPDATE";
                                    createJSONData.JSONEntityData = data;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighing.xsjs",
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
        batchDialog.setModal(true);
        batchDialog.setTitle("RM Reserved and Issued");

        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("WeighingId:    " + arraybatch[0] + "\n" + "PlanOrder:       " + arraybatch[1] + "\n" + "BomName:       " + arraybatch[2] + "\n" + "BomItemName:   " + arraybatch[3] + "\n" + "IngredientName:" + arraybatch[4] + "\n" + "RecommendedWeight:" + arraybatch[5] + "\n" + "EquipmentName: " + arraybatch[6] + "\n" + "OperatorName:  " + arraybatch[7] + "\n");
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
            ServerResponse.setText("")
            if (InputField()) {
                flag = validatePartBatch();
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
                    ////rajesh
                    weighingData.lotnumber=lotDropdown.getValue();
                    weighingData.WeighingId = weighingId;
                    createJSONData.JSONEntityData = weighingData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateWeighing.xsjs",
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
                            mbox("SUCCESS", "Issue Material", data);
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
                    ServerResponse.setText("Please Enter All the Batch");
                }
            } else {
               // ServerResponse.setText("Please Enter All the Fields");
                return false;
            }
        }

        function InputField() {
            if (batchNoText.getValue() == "Select") {
                mbox("ERROR", "Plan Order No", "Please Select The Plan Order No");
                return false;
            } else if (batchNoText.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Plan Order", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (bomNameCombo.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (partNameCombo.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (partBatchCombo.getValue() == '' || partBatchCombo.getValue() == null) {
                mbox("ERROR", "Part Batch", ValidationMessages.ATA_0016_EMPTY);
                return false
            } else if (grossQtyText.getValue() == '' || grossQtyText.getValue() == null) {
            	grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Gross Qty", "Please Enter the Gross Qty");
                return false;
            } else if (tareQtyText.getValue() == '' || tareQtyText.getValue() == null) {
            	tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Tare Qty", "Please Enter the Tare Qty");
                return false;
            } else if (equipmentNameCombo.getValue() == "Select") {
            	equipmentNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Equipment Name", "Please Select the Equipment Name");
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
            } else if (remainingQtyText.getValue() == '' || remainingQtyText.getValue() == null) {
                mbox("ERROR", "Remaining Qty", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!tareQtyFlag) {
            	tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Tare Qty", "Please Enter the Tare Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) <= 0 && weighedQtyText.getValue() != null && weighedQtyText.getValue() != "") {
            	weighedQtyText.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "Net Qty", "Please Enter the Net Quantity and Greater than zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(remainingQtyText.getValue())) {
            	weighedQtyText.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Remaining Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText.getValue())) {
            	weighedQtyText.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Batch Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText.getValue())) {
            	weighedQtyText.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "Net Qty", "Net Qty Should be equals to PlannedQty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) == 0) {
            	weighedQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Net Qty", "Should not be Equal to Zero");
                return false;
            } else return true;
        }
        function setstatesNone(){
	
        	
        	bomNameCombo.setValueState(sap.ui.core.ValueState.None);
        	partNameCombo.setValueState(sap.ui.core.ValueState.None);
        	partBatchCombo.setValueState(sap.ui.core.ValueState.None);
        	plannedQtyText.setValueState(sap.ui.core.ValueState.None);
        	batchQtyText.setValueState(sap.ui.core.ValueState.None);
        	grossQtyText.setValueState(sap.ui.core.ValueState.None);
        	tareQtyText.setValueState(sap.ui.core.ValueState.None);
        	equipmentNameCombo.setValueState(sap.ui.core.ValueState.None);
        	weighedQtyText.setValueState(sap.ui.core.ValueState.None);
        	operatorNameText.setValueState(sap.ui.core.ValueState.None);
        	ingredientText.setValueState(sap.ui.core.ValueState.None);
        	remainingQtyText.setValueState(sap.ui.core.ValueState.None);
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
        batchNoText.attachChange(function() {
        	printBatch.setEnabled(false);
        	setstatesNone();
            if (batchNoText.getValue() == "Select") {
                ClearAll();
                createweighing.setEnabled(false);
                bomNameCombo.removeAllItems();
                partBatchCombo.removeAllItems();
                partNameCombo.removeAllItems();
                weighingTable.unbindRows();
                equipmentNameCombo.removeAllItems();
                Printer.setEnabled(false);
                printBatch.setEnabled(false);
                pdfButton.setEnabled(false);
            } else {
            	equipmentNameCombo.removeAllItems();
            	
                ingredientText.setValue("");
                bomNameCombo.removeAllItems();
                partBatchCombo.removeAllItems();
                partNameCombo.removeAllItems();
                plannedQtyText.setValue("");
                batchQtyText.setValue("");
                grossQtyText.setValue("");
                tareQtyText.setValue("");
                remainingQtyText.setValue("");
                weighedQtyText.setValue("");
                Printer.setEnabled(true);
                //printBatch.setEnabled(true);
                pdfButton.setEnabled(true);
               
                onitDataLoad();
                //onInitLoad();
                createweighing.setEnabled(true);
                operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
                pdfParm = batchNoText.getValue();
                console.log('pdfParm', pdfParm);
                console.log('pdfParm 123', batchNoText.getValue());
                var weighingLoad = {};
                weighingLoad.EntityName = "WorkOrderApprovalHistory";
                weighingLoad.Match = {
                    PlannedOrderNumber: {
                        PlanOrderNumber: batchNoText.getValue()
                    }
                };
                weighingLoad.Projection = {
                    BomName: true,
                    BomRevision: true,
                    PlannedOrderNumber: {
                        Quantity: true,
                        Product: {
                            PartName: true,
                            PartRevision: true
                        }
                    }
                }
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
                        if (returnValue.length > 0) {
                            for (var i = 0; i < returnValue.length; i++) bomNameCombo.addItem(new sap.ui.core.ListItem({
                                text: returnValue[i].BomName + "__" + returnValue[i].BomRevision
                            }));
                            if (returnValue != null && returnValue.length > 0) {
                                try {
                                	// alert("1");
                                    if (bomGlobal != null) bomNameCombo.setValue(bomGlobal);
                                    else {
                                    	
                                    	//alert("2");
                                        bomNameCombo.setValue(returnValue[0].BomName + "__" + returnValue[0].BomRevision);
                                        lotQuantity = returnValue[0].PlannedOrderNumber.Quantity;
                                    }
                                    onInitLoad();
                                } catch (e) {
                                    console.log("from", e);
                                }
                            }
                        } else {
                            bomNameCombo.removeAllItems();
                        }
                    }
                });
                var weighingLoad = {};
                weighingLoad.EntityName = "Weighing";
                weighingLoad.Projection = WEIGHING_PROJECTION;
                weighingLoad.Condition = [{
                    ColumnName: "PlanOrder",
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
                        if (returnValue.length > 0) {
                        	////alert("in attachchange");
                            createweighing.setEnabled(false);
                        }
                    }
                });
            }
        });

        function batchNoTextFireChange() {
        	
            onitDataLoad();
            createweighing.setEnabled(true);
            var weighingLoad = {};
            weighingLoad.EntityName = "WorkOrderApprovalHistory";
            weighingLoad.Match = {
                PlannedOrderNumber: {
                    PlanOrderNumber: batchNoText.getValue()
                }
            };
            weighingLoad.Projection = {
                BomName: true,
                BomRevision: true,
                PlannedOrderNumber: {
                    Quantity: true,
                    Product: {
                        PartName: true,
                        PartRevision: true
                    }
                }
            }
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
                    if (returnValue.length > 0) {
                        for (var i = 0; i < returnValue.length; i++) bomNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].BomName + "__" + returnValue[i].BomRevision
                        }));
                        if (returnValue != null && returnValue.length > 0) {
                            try {
                            	//alert("3");
                                if (bomGlobal != null) bomNameCombo.setValue(bomGlobal);
                                else {
                                	//alert("4");
                                    bomNameCombo.setValue(returnValue[0].BomName + "__" + returnValue[0].BomRevision);
                                    lotQuantity = returnValue[0].PlannedOrderNumber.Quantity;
                                }
                            } catch (e) {
                                console.log("from", e);
                            }
                        }
                    } else {
                        bomNameCombo.removeAllItems();
                    }
                }
            });
            var weighingLoad = {};
            weighingLoad.EntityName = "Weighing";
            weighingLoad.Condition = [{
                ColumnName: "PlanOrder",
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
                    if (returnValue.length > 0) {
                    	////alert("in batchNoTexrFireChange");
                        createweighing.setEnabled(false);
                    }
                }
            });
        }
        bomNameCombo.attachChange(function() {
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
        });

        function validatePartBatch() {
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
                        batchQtyLabel.setText("Batch Qty:[" + batchQuantity[index].UOM + "]:");
                    } else {
                        batchQtyLabel.setText("Batch Qty:");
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
                        plannedQtyText.setValue(returnValue[0].PlannedQty);
                        plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.UOM + "]:");
                    } else {
                        plannedQtyText.setValue(returnValue[0].PlannedQty);
                        plannedQtyLabel.setText("PlannedQty:");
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
                    var receivingbatchTemplate = new sap.ui.core.ListItem({
                        text: "{receivingbatchFromPath>BatchNumber}"
                    });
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
                        	console.log("returnAdd",returnAdd);
                            batchQuantity = returnAdd;
                            partBatchCombo.removeAllItems();
                            partBatchCombo.unbindItems();
                            var batchItemModel = new sap.ui.model.json.JSONModel();
                            batchItemModel.setData({
                                batchItemPathRows: returnAdd
                            });
                            sap.ui.getCore().setModel(batchItemModel, "receivingbatchFromPath");
                            partBatchCombo.bindItems("receivingbatchFromPath>/batchItemPathRows", receivingbatchTemplate);
                            if (returnAdd.length > 0) {
                                partBatchCombo.setValue(returnAdd[0].BatchNumber);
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
                        plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.UOM + "]:");
                    } else {
                        plannedQtyLabel.setText("PlannedQty:");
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
                        UOM: true,
                        ExpiryDate: true
                    };
                    var receivingbatchTemplate = new sap.ui.core.ListItem({
                        text: "{receivingbatchFromPath>BatchNumber}"
                    });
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
                        	console.log("HERE");
                        	//////////////////////////////////////////////////////
                        	var arry=[];
							for(var i=0;i<returnAdd.length;i++){
								
                        		if(new Date(returnAdd[i].ExpiryDate)>new Date()){
                        			
                        			arry.push(returnAdd[i]);
                        			
                        		}else{
                        			
                        		}
                        	}
							
							console.log("final arry",arry);
							returnAdd=[];
							returnAdd=arry;
                        	//////////////////////////////////////////////////////
                            batchQuantity = returnAdd;
                            partBatchCombo.removeAllItems();
                            partBatchCombo.unbindItems();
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
        
        
        function isLotCreated(){
        	
        		var boolea=true;
        	  var viewdata = {};
        	  viewdata.EntityName = "WorkOrderApprovalHistory";
        	  viewdata.Condition = [{
                  ColumnName: "Status",
                  Value: "APPROVED"
              }, {
                  ColumnName: "PlannedOrderNumber.PlanOrderNumber",
                  Value: batchNoText.getValue()
              }];
        	  
             
              viewdata.schemaName = schemaPackName;
              viewdata.cdsName = cdsName;
             
              $.ajax({
                  type: "POST",
                  url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                  contentType: "application/json",
                  async: false,
                  data: JSON.stringify(viewdata),
                  dataType: "json",
                  beforeSend: function(data) {
                      sap.ui.core.BusyIndicator.show(0);
                  },
                  complete: function(data) {
                      sap.ui.core.BusyIndicator.hide();
                  },
                  success: function(returnAdd) {
                	  if(returnAdd.length>0){
                		
                	  }else{
                		  
                		  boolea=false;
                		 
                	  }
                	  
                  },
                  error: function(response) {
                      console.log("Request Failed==>", response);
                      if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                      else ServerResponse.setText("Invalid Service Name");
                  }
              });
             
              return boolea;
        }
        
        
        
        
        
        
        weighingTable.attachRowSelect(function(event) {
        	//selectedarray=weighingTable.getSelectedIndices();
        	setstatesNone();
        	partNameCombo.setEditable(false);
        	printBatch.setEnabled(true);
            var selectedRowIndex = event.getParameter("rowContext");
            var data = weighingTable.getModel();
            plannedQtyText.setValue(data.getProperty("RecommendedWeight", selectedRowIndex));
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "RESERVED") {
                partBatchCombo.setEditable(true);
                addWeighing.setEnabled(true);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                approve.setEnabled(true);
                grossQtyText.setValue("");
                tareQtyText.setValue("");
                weighedQtyText.setValue("");
                equipmentNameCombo.removeAllItems();
                onInitLoad();
                arraybatch = [];
                weighingId = data.getProperty("WeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = weighingId;
                var batchNo = data.getProperty("PlanOrder", selectedRowIndex);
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
                operatorNameText.setValue(data.getProperty("ContextId/EmployeeName", selectedRowIndex));
                ingredientText.setValue(data.getProperty("IngredientName", selectedRowIndex));
            } else if (status == "ISSUED") {
                addWeighing.setEnabled(false);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                equipmentNameCombo.removeAllItems();
                partBatchCombo.removeAllItems();
                partBatchCombo.unbindItems();
                partBatchCombo.setEditable(false);
                approve.setEnabled(true);
                arraybatch = [];
                weighingId = data.getProperty("WeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = weighingId;
                var batchNo = data.getProperty("PlanOrder", selectedRowIndex);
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
                partBatchGlobal = data.getProperty("ReceivingBatchNumber", selectedRowIndex);
                arraybatch[arraybatch.length] = partNumber;
                arraybatch[arraybatch.length] = data.getProperty("IngredientName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("EquipmentName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ReceivingBatchNumber", selectedRowIndex);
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
                partBatchCombo.setEnabled(true);
                addWeighing.setEnabled(false);
                approve.setEnabled(false);
                weighingId = null;
                partNumberGlobal = null;
                bomGlobal = null;
            }
        });

        function PrintRecords() {
            var RecordData = WinPrint;
            var wipData = RecordData[0].PlanOrder;
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body background=Lightblue>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">RM Reserved and Issued</h2></center>');
            winprint.document.write("<table ><tr><td><B>Plan Order No :</B></td><td><u>" + wipData + "</td></tr></u></table>");
            var RecordIssued = RecordsPrint;
            var table = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3></h3></tr>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlanOrder</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BomName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivingBatchNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperatorName</th>" + "</tr>";
            console.log("Testing", RecordIssued)
            for (var i = 0; i < RecordIssued.length; i++) {
                if ("ContextId" in RecordIssued[i]) var EmployeName = RecordIssued[i].ContextId.EmployeeName;
                else var EmployeName = "";
                if (RecordIssued[i].IngredientName != null && RecordIssued[i].IngredientName != undefined) {
                    Ingredient = RecordIssued[i].IngredientName
                } else {
                    Ingredient = "";
                }
                if (RecordIssued[i].RecommendedWeight != null && RecordIssued[i].RecommendedWeight != undefined) {
                    Recommended = RecordIssued[i].RecommendedWeight
                } else {
                    Recommended = "";
                }
                if (RecordIssued[i].GrossWeight != null && RecordIssued[i].GrossWeight != undefined) {
                    Gross = RecordIssued[i].GrossWeight
                } else {
                    Gross = "";
                }
                if (RecordIssued[i].TareWeight != null && RecordIssued[i].TareWeight != undefined) {
                    Tare = RecordIssued[i].TareWeight
                } else {
                    Tare = "";
                }
                if (RecordIssued[i].ActualWeight != null && RecordIssued[i].ActualWeight != undefined) {
                    Actual = RecordIssued[i].ActualWeight
                } else {
                    Actual = "";
                }
                if (RecordIssued[i].EquipmentName != null && RecordIssued[i].EquipmentName != undefined) {
                    Equipment = RecordIssued[i].EquipmentName
                } else {
                    Equipment = "";
                }
                if (RecordIssued[i].PlanOrder != null && RecordIssued[i].PlanOrder != undefined) {
                    Plan_Order = RecordIssued[i].PlanOrder
                } else {
                    Plan_Order = "";
                }
                if (RecordIssued[i].BomKey.BomName != null && RecordIssued[i].BomKey.BomName != undefined) {
                    Bom_Name = RecordIssued[i].BomKey.BomName
                } else {
                    Bom_Name = "";
                }
                if (RecordIssued[i].PartKey.PartName != null && RecordIssued[i].PartKey.PartName != undefined) {
                    Part_Name = RecordIssued[i].PartKey.PartName
                } else {
                    Part_Name = "";
                }
                if (RecordIssued[i].ReceivingBatchNumber != null && RecordIssued[i].ReceivingBatchNumber != undefined) {
                    Receiving_BatchNumber = RecordIssued[i].ReceivingBatchNumber
                } else {
                    Receiving_BatchNumber = "";
                }
                table += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Bom_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ingredient) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (RecordIssued[i].Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EmployeName) + '</td>'
                '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText, lotDropdown,createweighing);
        layoutUnit1.createRow(bomNameLabel, bomNameCombo, partNameLabel, partNameCombo);
        layoutUnit1.createRow(partBatchLabel, partBatchCombo, plannedQtyLabel, plannedQtyText);
        layoutUnit1.createRow(batchQtyLabel, batchQtyText, grossQtyLabel, grossQtyText);
        layoutUnit1.createRow(tareQtyLabel, tareQtyText, weighedQtyLabel, weighedQtyText, uomLabel);
        layoutUnit1.createRow(equipmentNameLabel, equipmentNameCombo, operatorNameLabel, operatorNameText);
        layoutUnit1.createRow(ingredientLabel, ingredientText, remainingLabel, remainingQtyText);
        layoutUnit1.createRow(sampleLabel, addWeighing, printBatch, pdfButton, Printer);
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
        ////createweighing.setEnabled(false);
        Printer.setEnabled(false);
        return layoutUnit;
    }
});