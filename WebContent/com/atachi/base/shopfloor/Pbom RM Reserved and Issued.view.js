sap.ui.jsview("com.atachi.base.shopfloor.Pbom RM Reserved and Issued", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Pbom RM Reserved and Issued";
    },
    createContent: function(oController) {
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px'
        });
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['150px', '150px', '220px', '180px', '220px', '150px']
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
        var RemainingQTYLabel = null;
        var batchQtyText = null;
        var RemainingQTY = null;
        var uomLabel = null;
        var weighedQtyLabel = null;
        var weighedQtyText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var lotQuantity = 0;
        var partBatchGlobal = null;
        var operationNameflag = false;
        var weighedQtyFlag = false;
        var batchQtyFlag = false;
        var plannedQtyFlag = false;
        var grossQtyFlag = false;
        var tareQtyFlag = false;
        var lotDropdown=null;
        var lotDropdownLabel=null;
        packweighingCols = {
            "cols": [{
                "ColumnName": "Plan Order No",
                "BindingAttribute": "PlanOrder",
                //"width" : "120px"
            }, {
                "ColumnName": "PbomName",
                "BindingAttribute": "PbomKey/PbomName",
                //"width" : "120px"
            }, {
                "ColumnName": "ReceivingBatchNumber",
                "BindingAttribute": "ReceivingBatchNumber",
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
            ReceivingBatchNumber: true,
            RecommendedWeight: true
        };
        
        
        lotDropdownLabel = new sap.ui.commons.Label({
            text: "LOT Number:",
            required: true
        });
        lotDropdown = new sap.ui.commons.DropdownBox({
            tooltip: "Plan Order No",
            editable: true,
            change: function() {
            	////alert("FG number is"+testjson[lotDropdown.getValue()]);
            	Refresh();
            	onitDataLoad();
            	 var weighingLoad = {};
                 weighingLoad.EntityName = "PackWeighing";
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
                        	 createpackweighing.setEnabled(false);
                         }else{
                        	 createpackweighing.setEnabled(true);
                         }
                     }
                 });
            }
        });
        
        
        
        batchNoLabel = new sap.ui.commons.Label({
            text: "Plan Order No:",
            required: true
        });
        var unitDatavalue1=[];
        batchNoText = new sap.ui.commons.DropdownBox({
            tooltip: "Plan Order No",
            editable: true,
            change: function() {
            	unitDatavalue1=[];
                loadLOTs(batchNoText.getValue());
            }
        });
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        bomNameLabel = new sap.ui.commons.Label({
            text: "PbomName:",
            required: true
        });
        bomNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Bom Name",
            editable: true
        });
        partNameLabel = new sap.ui.commons.Label({
            text: "PackingMaterialName:",
            required: true
        });
        partNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Name",
            enabled: true
        });
        partBatchLabel = new sap.ui.commons.Label({
            text: "Part Batch No:",
            editable: true
        });
        partBatchCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Part Batch No",
            editable: true
        });
        operatorNameLabel = new sap.ui.commons.Label({
            text: "OperatorName:",
            required: true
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
            text: "TareQty:",
            required: true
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
            text: "PlannedQty:",
            required: true
        });
        plannedQtyText = new sap.ui.commons.TextField({
            tooltip: "PlannedQty",
            editable: false
        });
        batchQtyLabel = new sap.ui.commons.Label({
            text: "BatchQty:",
            required: true
        });
        batchQtyText = new sap.ui.commons.TextField({
            tooltip: "Batch Qty",
            editable: false
        });
        RemainingQTYLabel = new sap.ui.commons.Label({
            text: "RemainingQTY:",
            required: true
        });
        RemainingQTY = new sap.ui.commons.TextField({
            tooltip: "Remaining QTY",
            editable: false
        });
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
        weighedQtyLabel = new sap.ui.commons.Label({
            text: "NetQty:",
            required: true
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
            press: function() {
                if (batchNoText.getValue() == "Select") {
                    mbox("INFORMATION", "Plan Order No", "Please Select The Plan Order No");
                    return false;
                }else if(lotDropdown.getValue()=="" || lotDropdown.getValue()=="Select"){
               	 mbox("ERROR", "LOT Number", "Please Select The LOT Number");
                 return false;
            } else {
                    createpackweighingandDispensing();
                }
            }
        });
        var addPackweighing = new sap.ui.commons.Button({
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
        var Printed = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (batchNoText.getValue() == null || batchNoText.getValue() == undefined || batchNoText.getValue() == '' || batchNoText.getValue() == "Select") {
                    mbox("ERROR", "PlanOrder", "Please Enter the Plan Order No");
                    return false;
                } else {
                    PrintedRecord();
                }
            }
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (validate()) {
                    updatePDFQuery('reset');
                    updatePDFQuery('update');
                    var pdfData = 'PM Reserved and Issued';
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
        
        
        
        
        function loadLOTs(ponumber){
        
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
                    console.log("unitDatavalue length", unitDatavalue.length);
                    if(unitDatavalue.length>0){
                    //var lotnumber =  unitDatavalue[0].UnitKey.UnitNumber;
                    //testjson[lotnumber]=ponumber;
                    //console.log("jjjjjjjjjj",testjson[lotnumber]);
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
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        
        
        
        
        

        function validate() {
            if (batchNoText.getValue() == null || batchNoText.getValue() == undefined || batchNoText.getValue() == '' || batchNoText.getValue() == "Select") {
                mbox("ERROR", "PlanOrder", "Please Enter the Plan Order No");
                return false;
            }
            return true;
        }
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
           /* onChangeLoad.Condition = [{
                ColumnName: "Status",
                Value: ['Open', 'Modified'],
                ConType: "in"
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
                            batchNoText.fireChange();
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                }
            });
        }

        function updatePDFQuery(oper) {
            var param = batchNoText.getValue();
            if (param != "") {
                var viewData = {};
                viewData.FormName = 'PM Reserved and Issued';
                viewData.QueryName = 'PM Reserved and Issued_Query';
                viewData.Operation = oper;
                viewData.paramVar = param;
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                // start
                var problemUrl = "/" + schemaPackName + "/xsds/shopfloor/PDFQueryUpdate.xsjs?";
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
                var packweighingModel = new sap.ui.model.json.JSONModel();
                var equiLoad = {};
                equiLoad.EntityName = "PackWeighing";
                equiLoad.Projection = WEIGHING_PROJECTION;
                equiLoad.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: batchNoText.getValue()
                },{
                    ColumnName: "BatchNo",
                    Value: lotDropdown.getValue()
                },
                {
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
                        //code
                        RecordsPrint = equip;
                        WinPrint = equip;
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
                packweighingData.lotnumber = lotDropdown.getValue();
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
                        mbox("INFORMATION", "Weighing & Dispensing", data);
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
        batchDialog.setModal(true);
        batchDialog.setTitle("Pbom RM Reserved and Issued");

        function batchPrint() {
            console.log("Hi", arraybatch);
            console.log('length-->' + arraybatch.length);
            if (arraybatch.length == 0) {
                mbox("WARNING", "", "Please Select a record");
                return false;
            }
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
            plannedQtyText.setValue('');
            grossQtyText.setValue('');
            tareQtyText.setValue('');
            weighedQtyText.setValue('');
            batchQtyText.setValue('');
            RemainingQTY.setValue('');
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
                        mbox("INFORMATION", "ISSUE MATERIAL", data);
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
        	var grossvalue=grossQtyText.getValue();
        	var tarevalue=tareQtyText.getValue();
        	if (batchNoText.getValue() == "Select") {
                mbox("ERROR", "Plan Order Number", "Please Select the Plan Order Number");
                return false;
            } else if (lotDropdown.getValue() == "Select") {
                mbox("ERROR", "LOT Number", "Please Select the LOT Number");
                return false;
            }else if (batchNoText.getValue() == '' || batchNoText.getValue() == null) {
                mbox("ERROR", "Plan Order Number", ValidationMessages.ATA_0016_EMPTY);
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
            } else if (RemainingQTY.getValue() == '' || RemainingQTY.getValue() == null) {
                mbox("ERROR", "Remaining Qty", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }  else if (grossQtyText.getValue() != '' && !grossvalue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
            	grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Gross Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }else if (!grossQtyFlag) {
            	mbox("ERROR", "Gross Qty", "Please Enter the Gross Qty");
                grossQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }else if (tareQtyText.getValue()!= '' && !tarevalue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
            	tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Tare Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
            else if (tareQtyText.getValue().trim() == '') {
            	mbox("ERROR", "Tare Qty", "Please Enter the Tare Qty");
                tareQtyText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }  else if (parseFloat(weighedQtyText.getValue()) <= 0 && weighedQtyText.getValue() != null && weighedQtyText.getValue() != "") {
                mbox("ERROR", "Net Qty", "Please Enter the Net Quantity and Greater than zero");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Batch Qty");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) > parseFloat(RemainingQTY.getValue())) {
                mbox("ERROR", "Net Qty", "Should Be Less than or Equal To Remaining QTY");
                return false;
            } else if (parseFloat(weighedQtyText.getValue()) == 0) {
                mbox("ERROR", "Net Qty", "Should not be Equal to Zero");
                return false;
            } else return true;
        }

        function operatorName() {
            operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
        }
        batchNoText.attachChange(function() {
            if (batchNoText.getValue() == "Select") {
                Refresh();
                bomNameCombo.removeAllItems();
                createpackweighing.setEnabled(false);
                packweighingTable.unbindRows();
                operatorNameText.setValue("");
                partBatchCombo.setEditable(true);
            } else {
            	
                operatorName();
                //onitDataLoad();
                Refresh();
                createpackweighing.setEnabled(true);
                partBatchCombo.setEditable(true);
                var packweighingLoad = {};
                packweighingLoad.EntityName = "PackWeighing";
                packweighingLoad.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: batchNoText.getValue()
                }];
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
                    onChangeLoad.Projection = {
                        PbomName: true,
                        PbomRevision: true,
                        BatchQuantity: true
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
                                text: returnValue[i].PbomName + "__" + returnValue[i].PbomRevision
                            }));
                            if (returnValue != null && returnValue.length > 0) {
                                try {
                                    if (bomGlobal != null) bomNameCombo.setValue("");
                                    else bomNameCombo.setValue(returnValue[0].PbomName + "__" + returnValue[0].PbomRevision);
                                    lotQuantity = returnValue[0].BatchQuantity;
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
                    partNameCombo.removeAllItems();
                    for (var i = 0; i < returnValue.length; i++) partNameCombo.addItem(new sap.ui.core.ListItem({
                        text: returnValue[i].PartKey.PackingMaterialName
                    }));
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            if (partNumberGlobal != null) partNameCombo.setValue(partNumberGlobal);
                            else partNameCombo.setValue(returnValue[0].PartKey.PackingMaterialName);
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
        partBatchCombo.attachChange(function() {
            var batchNumberValue = partBatchCombo.getValue();
            for (var index = 0; index < batchQuantity.length; index++) {
                if (batchQuantity[index].BatchNumber == batchNumberValue) {
                    batchQtyText.setValue(batchQuantity[index].ReceivedQuantity);
                    RemainingQTY.setValue(batchQuantity[index].RemainingQuantity);
                    console.log("batchQtyText", batchQuantity);
                    if (batchQuantity[index].UOM != '') {
                        batchQtyLabel.setText("BatchQty:[" + batchQuantity[index].UOM + "]:");
                    } else {
                        batchQtyLabel.setText("BatchQty:");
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
                    if (returnValue[0].PartKey.PMUOM != null && returnValue[0].PartKey.PMUOM != '') {
                        plannedQtyText.setValue(returnValue[0].PlannedQty);
                        plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.PMUOM + "]:");
                    } else {
                        plannedQtyText.setValue(returnValue[0].PlannedQty);
                        plannedQtyLabel.setText("PlannedQty:");
                    }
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
                        UOM: true,
                        RemainingQuantity: true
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
                            console.log('batchQuantity test: ', batchQuantity);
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
                                RemainingQTY.setValue(returnAdd[0].RemainingQuantity);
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
        	ServerResponse.setText("");
        	printBatch.setEnabled(true);
            var selectedRowIndex = event.getParameter("rowContext");
            var data = packweighingTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            if (status == "RESERVED") {
                addPackweighing.setEnabled(true);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                partBatchCombo.setEditable(true);
                approve.setEnabled(true);
                grossQtyText.setValue("");
                tareQtyText.setValue("");
                weighedQtyText.setValue("");
                arraybatch = [];
                packWeighingId = data.getProperty("PackWeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = packWeighingId;
                var batchNo = data.getProperty("PlanOrder", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                var bomName = data.getProperty("PbomKey/PbomName", selectedRowIndex);
                var bomRevision = data.getProperty("PbomKey/PbomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                console.log("Sampleeeeeeeeee" + bomGlobal);
                bomNameCombo.addItem(new sap.ui.core.ListItem({
                    text: bomGlobal
                }));
                console.log("Sampleeeeeeeeee 1" + bomGlobal);
                //Instead of fire change
                var bomName = bomNameCombo.getValue();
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
                        partNameCombo.removeAllItems();
                        for (var i = 0; i < returnValue.length; i++) partNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].PartKey.PackingMaterialName
                        }));
                        if (returnValue != null && returnValue.length > 0) {
                            try {
                                if (partNumberGlobal != null) partNameCombo.setValue(partNumberGlobal);
                                else partNameCombo.setValue(returnValue[0].PartKey.PackingMaterialName);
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
                                        if (returnValue[0].PartKey.PMUOM != null && returnValue[0].PartKey.PMUOM != '') {
                                            plannedQtyText.setValue(returnValue[0].PlannedQty);
                                            plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.PMUOM + "]:");
                                        } else {
                                            plannedQtyText.setValue(returnValue[0].PlannedQty);
                                            plannedQtyLabel.setText("PlannedQty:");
                                        }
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
                                            UOM: true,
                                            RemainingQuantity: true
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
                                                console.log('batchQuantity test: ', batchQuantity);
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
                                                    RemainingQTY.setValue(returnAdd[0].RemainingQuantity);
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
                                // Instead fire change - end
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
                //Instead of fire change - end
                console.log("Sampleeeeeeeeee 2" + bomGlobal);
                var partNumber = data.getProperty("PartKey/PackingMaterialName", selectedRowIndex);
                console.log("Sampleeeeeeeeee 3" + bomGlobal);
                partNumberGlobal = partNumber;
                arraybatch[arraybatch.length] = partNumber;
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                console.log("arraybatch", arraybatch);
            } else if (status == "ISSUED") {
                addPackweighing.setEnabled(false);
                bomNameCombo.removeAllItems();
                partNameCombo.removeAllItems();
                approve.setEnabled(true);
                partBatchCombo.removeAllItems();
                partBatchCombo.unbindItems();
                partBatchCombo.setEditable(false);
                arraybatch = [];
                packWeighingId = data.getProperty("PackWeighingId", selectedRowIndex);
                arraybatch[arraybatch.length] = packWeighingId;
                var batchNo = data.getProperty("PlanOrder", selectedRowIndex);
                arraybatch[arraybatch.length] = batchNo;
                partBatchGlobal = data.getProperty("ReceivingBatchNumber", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ReceivingBatchNumber", selectedRowIndex);
                //code 
                arraybatch[arraybatch.length] = data.getProperty("GrossWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("ActualWeight", selectedRowIndex);
                arraybatch[arraybatch.length] = data.getProperty("TareWeight", selectedRowIndex);
                var bomName = data.getProperty("PbomKey/PbomName", selectedRowIndex);
                var bomRevision = data.getProperty("PbomKey/PbomRevision", selectedRowIndex);
                arraybatch[arraybatch.length] = bomName;
                bomGlobal = bomName + "__" + bomRevision;
                console.log("Sampleeeeeeeeee" + bomGlobal);
                bomNameCombo.addItem(new sap.ui.core.ListItem({
                    text: bomGlobal
                }));
                partBatchCombo.addItem(new sap.ui.core.ListItem({
                    text: data.getProperty("ReceivingBatchNumber", selectedRowIndex)
                }));
                grossQtyText.setValue(data.getProperty("GrossWeight", selectedRowIndex));
                tareQtyText.setValue(data.getProperty("TareWeight", selectedRowIndex));
                weighedQtyText.setValue(data.getProperty("ActualWeight", selectedRowIndex));
                console.log("Sampleeeeeeeeee 1" + bomGlobal);
                var bomName = bomNameCombo.getValue();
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
                        partNameCombo.removeAllItems();
                        for (var i = 0; i < returnValue.length; i++) partNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].PartKey.PackingMaterialName
                        }));
                        if (returnValue != null && returnValue.length > 0) {
                            try {
                                if (partNumberGlobal != null) partNameCombo.setValue(partNumberGlobal);
                                else partNameCombo.setValue(returnValue[0].PartKey.PackingMaterialName);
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
                                        if (returnValue[0].PartKey.PMUOM != null && returnValue[0].PartKey.PMUOM != '') {
                                            plannedQtyText.setValue(returnValue[0].PlannedQty);
                                            plannedQtyLabel.setText("PlannedQty[" + returnValue[0].PartKey.PMUOM + "]:");
                                        } else {
                                            plannedQtyText.setValue(returnValue[0].PlannedQty);
                                            plannedQtyLabel.setText("PlannedQty:");
                                        }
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
                                            UOM: true,
                                            RemainingQuantity: true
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
                                                console.log('batchQuantity test: ', batchQuantity);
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
                                                    batchQtyText.setValue(returnAdd[0].ReceivedQuantity);
                                                    alert("Qty isss" + returnAdd[0].RemainingQuantity);
                                                    RemainingQTY.setValue(returnAdd[0].RemainingQuantity);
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
                console.log("Sampleeeeeeeeee 2" + bomGlobal);
                var partNumber = data.getProperty("PartKey/PackingMaterialName", selectedRowIndex);
                console.log("Sampleeeeeeeeee 3" + bomGlobal);
                partNumberGlobal = partNumber;
                arraybatch[arraybatch.length] = partNumber;
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                arraybatch[arraybatch.length] = data.getProperty("RecommendedWeight", selectedRowIndex);
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                arraybatch[arraybatch.length] = data.getProperty("ContextId/EmployeeName", selectedRowIndex);
                console.log("Sampleeeeeeeeee 4" + bomGlobal);
                console.log("arraybatch", arraybatch);
                operatorNameText.setValue(data.getProperty("ContextId/EmployeeName", selectedRowIndex));
            } else {
                partBatchCombo.setEnabled(true);
                addPackweighing.setEnabled(false);
                approve.setEnabled(false);
                packWeighingId = null;
                partNumberGlobal = null;
                bomGlobal = null;
            }
        });

        function PrintedRecord() {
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
            winprint.document.write('<center><h2 style="font-family:Arial;">PM Reserved and Issued</h2></center>');
            winprint.document.write("<table ><tr><td><B>Plan Order No :</B></td><td><u>" + wipData + "</td></tr></u></table>");
            var RecordReserved = RecordsPrint;
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3></h3></tr>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Plan Order No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PbomName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PackingMaterialName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperatorName</th>" + "</tr>";
            for (var i = 0; i < RecordReserved.length; i++) {
                if (RecordReserved[i].RecommendedWeight != null && RecordReserved[i].RecommendedWeight != undefined) {
                    Recommended_Weight = RecordReserved[i].RecommendedWeight
                } else {
                    Recommended_Weight = "";
                }
                if (RecordReserved[i].GrossWeight != null && RecordReserved[i].GrossWeight != undefined) {
                    Gross_Weight = RecordReserved[i].GrossWeight
                } else {
                    Gross_Weight = "";
                }
                if (RecordReserved[i].TareWeight != null && RecordReserved[i].TareWeight != undefined) {
                    Tare_Weight = RecordReserved[i].TareWeight
                } else {
                    Tare_Weight = "";
                }
                if (RecordReserved[i].ActualWeight != null && RecordReserved[i].ActualWeight != undefined) {
                    Actual_Weight = RecordReserved[i].ActualWeight
                } else {
                    Actual_Weight = "";
                }
                if (RecordReserved[i].PlanOrder != null && RecordReserved[i].PlanOrder != undefined) {
                    Plan_Order = RecordReserved[i].PlanOrder
                } else {
                    Plan_Order = "";
                }
                if (RecordReserved[i].PbomKey.PbomName != null && RecordReserved[i].PbomKey.PbomName != undefined) {
                    Pbom_Name = RecordReserved[i].PbomKey.PbomName
                } else {
                    Pbom_Name = "";
                }
                if (RecordReserved[i].PartKey.PackingMaterialName != null && RecordReserved[i].PartKey.PackingMaterialName != undefined) {
                    Packing_MaterialName = RecordReserved[i].PartKey.PackingMaterialName
                } else {
                    Packing_MaterialName = "";
                }
                if (RecordReserved[i].Status != null && RecordReserved[i].Status != undefined) {
                    Status_Data = RecordReserved[i].Status
                } else {
                    Status_Data = "";
                }
                if (RecordReserved[i].ContextId.EmployeeName != null && RecordReserved[i].ContextId.EmployeeName != undefined) {
                    Employee_Name = RecordReserved[i].ContextId.EmployeeName
                } else {
                    Employee_Name = "";
                }
                if (RecordReserved[i].ReceivingBatchNumber != null && RecordReserved[i].ReceivingBatchNumber != undefined) {
                    ReceivingBatch_Number = RecordReserved[i].ReceivingBatchNumber
                } else {
                    ReceivingBatch_Number = "";
                }
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Pbom_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ReceivingBatch_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Packing_MaterialName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Status_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Name) + '</td>'
                '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        ////////////////////////////mycode end ///////////
        function Refresh() {
            partNameCombo.removeAllItems();
            partBatchCombo.removeAllItems();
            plannedQtyText.setValue("");
            batchQtyText.setValue("");
            grossQtyText.setValue("");
            tareQtyText.setValue("");
            weighedQtyText.setValue("");
            RemainingQTY.setValue("");
        }
        var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(5);
        layoutUnit1.createRow(batchNoLabel, batchNoText, lotDropdownLabel,lotDropdown,createpackweighing);
        layoutUnit1.createRow(bomNameLabel, bomNameCombo, partNameLabel, partNameCombo);
        layoutUnit1.createRow(partBatchLabel, partBatchCombo, plannedQtyLabel, plannedQtyText);
        layoutUnit1.createRow(batchQtyLabel, batchQtyText, grossQtyLabel, grossQtyText);
        layoutUnit1.createRow(tareQtyLabel, tareQtyText, weighedQtyLabel, weighedQtyText, uomLabel);
        layoutUnit1.createRow(operatorNameLabel, operatorNameText, RemainingQTYLabel, RemainingQTY);
        layoutUnit1.createRow("");
        layoutUnit1.createRow(sampleLabel, addPackweighing, printBatch, pdfButton, Printed);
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