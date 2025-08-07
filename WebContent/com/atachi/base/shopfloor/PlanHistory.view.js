sap.ui.jsview("com.atachi.base.shopfloor.PlanHistory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.PlanHistory";
    },
    createContent: function(oController) {
        var planOrdrHistory = null;
        var ServerResponse = null;
        var ordrNmbrVar = '';
        var ordrNmbr = {};
        var fgordrNmbr = '';
        var sfgordrNmbr = '';
        var selctedOrdrNmbr = '';
        var FGLotHistoryTablePrint = null;
        var SFGLotHistoryTablePrint = null;
        var consumptionPrint = null;
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 10,
            widths: ['80px', '160px', '110px', '160px', '40px', '100px', '100px', '100px', '90px', '80px']
        });
        var FGLotHistoryTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var SFGLotHistoryTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var consumptionTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var FGLotHistoryModel = new sap.ui.model.json.JSONModel();
        var SFGLotHistoryModel = new sap.ui.model.json.JSONModel();
        var RMConsupModel = new sap.ui.model.json.JSONModel();
        var consumptionModel = new sap.ui.model.json.JSONModel();
        var LOTHistoryCols = null;
        LOTHistoryCols = {
            "cols": [{
                "ColumnName": "LOT Number",
                "BindingAttribute": "UnitKey/UnitNumber",
                "width": "170px"
            }, {
                "ColumnName": "Creation Time",
                "BindingAttribute": "CreationTime",
                "width": "170px"
            }, {
                "ColumnName": "Equipment Name",
                "BindingAttribute": "Transactions/EquipmentName",
                "width": "150px"
            }, {
                "ColumnName": "Production Line",
                "BindingAttribute": "Transactions/ProductionLine",
                "width": "100px"
            }, {
                "ColumnName": "Unit Status",
                "BindingAttribute": "Status",
                "width": "100px"
            }, {
                "ColumnName": "Operation Name",
                "BindingAttribute": "CurrentOperationName",
                "width": "130px"
            }, {
                "ColumnName": "QtyCreated",
                "BindingAttribute": "QtyCreated",
                "width": "75px"
            }, {
                "ColumnName": "QtyStarted",
                "BindingAttribute": "QtyStarted",
                "width": "75px"
            }, {
                "ColumnName": "QtyCompleted",
                "BindingAttribute": "QtyCompleted",
                "width": "75px"
            }, {
                "ColumnName": "Employee Name",
                "BindingAttribute": "Transactions/EmployeeId",
                "width": "130px"
            }, {
                "ColumnName": "ESignature By",
                "BindingAttribute": "ESignature",
                "width": "100px"
            }, ]
        };
        var SFGHistoryCols = null;
        SFGHistoryCols = {
            "cols": [{
                "ColumnName": "LOT Number",
                "BindingAttribute": "UnitKey/UnitNumber",
                "width": "170px"
            }, {
                "ColumnName": "Creation Time",
                "BindingAttribute": "CreationTime",
                "width": "170px"
            }, {
                "ColumnName": "Equipment Name",
                "BindingAttribute": "Transactions/EquipmentName",
                "width": "150px"
            }, {
                "ColumnName": "Production Line",
                "BindingAttribute": "Transactions/ProductionLine",
                "width": "100px"
            }, {
                "ColumnName": "Unit Status",
                "BindingAttribute": "Status",
                "width": "100px"
            }, {
                "ColumnName": "Operation Name",
                "BindingAttribute": "CurrentOperationName",
                "width": "130px"
            }, {
                "ColumnName": "QtyCreated",
                "BindingAttribute": "QtyCreated",
                "width": "75px"
            }, {
                "ColumnName": "QtyStarted",
                "BindingAttribute": "QtyStarted",
                "width": "75px"
            }, {
                "ColumnName": "QtyCompleted",
                "BindingAttribute": "QtyCompleted",
                "width": "75px"
            }, {
                "ColumnName": "Employee Name",
                "BindingAttribute": "Transactions/EmployeeId",
                "width": "130px"
            }, {
                "ColumnName": "ESignature By",
                "BindingAttribute": "ESignature",
                "width": "100px"
            }, ]
        };
        var UNIT_HISTORY_PRO = {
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
        var MaterialIssuedTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var materialIssuedModel = new sap.ui.model.json.JSONModel();
        var materialIssuedCols = {
            "colls": [{
                "ColumnName": "Part Name",
                "BindingAttribute": "PartKey/PartName"
            }, {
                "ColumnName": "Batch Number",
                "BindingAttribute": "BatchNo"
            }, {
                "ColumnName": "Receiving Batch Number",
                "BindingAttribute": "ReceivingBatchNumber"
            }, {
                "ColumnName": "Planned Order Number",
                "BindingAttribute": "PlanOrder"
            }, {
                "ColumnName": "IngredientName",
                "BindingAttribute": "IngredientName"
            }, {
                "ColumnName": "Recommended Weight",
                "BindingAttribute": "RecommendedWeight"
            }, {
                "ColumnName": "Actual Weight",
                "BindingAttribute": "ActualWeight"
            }, {
                "ColumnName": "Gross Weight",
                "BindingAttribute": "GrossWeight"
            }, {
                "ColumnName": "Tare Weight",
                "BindingAttribute": "TareWeight"
            }, {
                "ColumnName": "Equipment Name",
                "BindingAttribute": "EquipmentName"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }]
        };
        var packMaterialIssuedCols = {
            "colls": [{
                "ColumnName": "Packing Material Name",
                "BindingAttribute": "PartKey/PackingMaterialName"
            }, {
                "ColumnName": "Batch Number",
                "BindingAttribute": "BatchNo"
            }, {
                "ColumnName": "Receiving Batch Number",
                "BindingAttribute": "ReceivingBatchNumber"
            }, {
                "ColumnName": "Planned Order Number",
                "BindingAttribute": "PlanOrder"
            }, {
                "ColumnName": "Recommended Weight",
                "BindingAttribute": "RecommendedWeight"
            }, {
                "ColumnName": "Actual Weight",
                "BindingAttribute": "ActualWeight"
            }, {
                "ColumnName": "Gross Weight",
                "BindingAttribute": "GrossWeight"
            }, {
                "ColumnName": "Tare Weight",
                "BindingAttribute": "TareWeight"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }]
        };
        var packMaterialIssuedTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var packmaterialIssuedModel = new sap.ui.model.json.JSONModel();
        var UNIT_STATUS_PROJECTION = {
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
        var planHistoryCols = null;
        planHistoryCols = {
            "cols": [{
                "ColumnName": "OrderNumber",
                "BindingAttribute": "OrderNumber",
                "width": "120px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartName",
                "width": "120px"
            }, {
                "ColumnName": "PartRevision",
                "BindingAttribute": "PartRevision",
                "width": "120px"
            }, {
                "ColumnName": "PlannedOrderNumber",
                "BindingAttribute": "PlannedOrderNumber/PlanOrderNumber",
                "width": "120px"
            }, {
                "ColumnName": "Description",
                "BindingAttribute": "PlannedOrderNumber/Description",
                "width": "120px"
            }, {
                "ColumnName": "Shift",
                "BindingAttribute": "PlannedOrderNumber/Shift",
                "width": "120px"
            }, {
                "ColumnName": "Factory",
                "BindingAttribute": "PlannedOrderNumber/FactoryKey/FactoryName",
                "width": "120px"
            }, {
                "ColumnName": "Customer",
                "BindingAttribute": "PlannedOrderNumber/CustomerKey/CustomerName",
                "width": "120px"
            }, {
                "ColumnName": "Originator",
                "BindingAttribute": "Originator",
                "width": "120px"
            }, {
                "ColumnName": "Approver",
                "BindingAttribute": "Approver",
                "width": "120px"
            }, {
                "ColumnName": "CreationTime",
                "BindingAttribute": "CreationTime",
                "width": "120px"
            }, {
                "ColumnName": "ModifiedTime",
                "BindingAttribute": "ModifiedTime",
                "width": "120px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "150px"
            }]
        };
        var consumptionCols = {
            "cols": [{
                "ColumnName": "Lot Number",
                "BindingAttribute": "UnitKey/UnitNumber"
            }, {
                "ColumnName": "PartSerial",
                "BindingAttribute": "PartSerial"
            }, {
                "ColumnName": "Part Name",
                "BindingAttribute": "ConsumedPart/PartName"
            }, {
                "ColumnName": "Bom Item Name",
                "BindingAttribute": "BomItemKey/BomItemName"
            }, {
                "ColumnName": "ConsumedQty",
                "BindingAttribute": "ConsumedQty"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty"
            }, {
                "ColumnName": "Consumption Time",
                "BindingAttribute": "ConsumptionStartTime"
            }, {
                "ColumnName": "Workflow Name",
                "BindingAttribute": "WorkflowKey/WorkflowName"
            }, {
                "ColumnName": "Operation",
                "BindingAttribute": "Operation"
            }, {
                "ColumnName": "Comments",
                "BindingAttribute": "Comments"
            }, {
                "ColumnName": "User Name",
                "BindingAttribute": "UserName"
            }]
        };
        var PlanOrderNumberLabel = null;
        var PlanOrderNumberTF = null;
        var unitNumberBtn = null;
        //////////////////////////////////////////////////////////////////
        var deletedPOModel = new sap.ui.model.json.JSONModel();
        var deletedPOTable = new sap.ui.table.DataTable({
            width: '1250px',
            title: "Deleted PlanOrders",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var deletedPOCell = new sap.ui.commons.layout.MatrixLayoutCell();
        deletedPOCell.setColSpan(10);
        
        var deletedPOPanel = new sap.ui.commons.Panel();
        deletedPOPanel.setTitle(new sap.ui.core.Title({
            text: "PlanOrders"
        }));
        deletedPOPanel.removeAllContent();
        deletedPOPanel.addContent(deletedPOTable);
        deletedPOCell.addContent(deletedPOPanel);
        var deletedPOCols = {
                "cols": [{
                    "ColumnName": "PlanOrderNumber",
                    "BindingAttribute": "PlanOrderNumber",
                    	 "width": "120px"
                }, {
                    "ColumnName": "Product",
                    "BindingAttribute": "Product",
                    	 "width": "120px"
                }, {
                    "ColumnName": "SemiFinishedPart",
                    "BindingAttribute": "SemiFinishedPart",
                    	 "width": "120px"
                }, {
                    "ColumnName": "Quantity",
                    "BindingAttribute": "Quantity",
                    	 "width": "120px"
                }, {
                    "ColumnName": "CreatedDate",
                    "BindingAttribute": "CreatedDate",
                    	 "width": "120px"
                }, {
                    "ColumnName": "DeletedDate",
                    "BindingAttribute": "DeletedDate",
                    	 "width": "120px"
                }, {
                    "ColumnName": "DeletedBy",
                    "BindingAttribute": "SessionUser",
                    	 "width": "120px"
                }]
            };
        var innerlayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 10,
            widths: ['110px', '160px', '160px', '100px', '100px', '100px', '100px', '100px', '90px', '80px']
		});
        
        function getDeletedPOs(){
        	var viewData = {};
            viewData.EntityName = "DeletedPlanOrders";
            viewData.Limit = 500;
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.TimeZone = [{
                ColumnName: "POCreatedDate"
            }, {
                ColumnName: "DeletedDate"
            }];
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
                    
                    if (datavalue.length > 0) {
                        
                        deletedPOModel.setData({
                            rows: datavalue,
                            deletedPOCols: deletedPOCols
                        });
                        deletedPOTable.setModel(deletedPOModel);
                        deletedPOTable.bindAggregation("columns", "/deletedPOCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        deletedPOTable.bindRows("/rows");
                        console.log("values binded");
                    } else {
                    	deletedPOTable.bindRows("");
                    }
                }
            });
            innerlayout.createRow("");
            innerlayout.createRow(deletedPOCell);
            innerLayoutcell.addContent(innerlayout);
    		layoutUnit.createRow(innerLayoutcell);
        }
        
        
        
        var PlanOrderDropLabel = new sap.ui.commons.Label({
            text: "Select Type"
        });
       
        var innerLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
		 innerLayoutcell.setColSpan(10);
        var PlanOrderDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        PlanOrderDropBox.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        PlanOrderDropBox.addItem(new sap.ui.core.ListItem({
            text: "Deleted PlanOrders"
        }));
        PlanOrderDropBox.addItem(new sap.ui.core.ListItem({
            text: "Current PlanOrders"
        }));
        PlanOrderDropBox.attachChange(function() {
        	if(PlanOrderDropBox.getValue()=="Current PlanOrders"){
        		innerlayout.removeAllRows();
        		innerlayout.createRow("");
        		innerlayout.createRow(PlanOrderNumberLabel, PlanOrderNumberTF, unitNumberBtn, "", wipButton, pdfButton);
        		innerlayout.createRow(serverResponseMLC);
        		innerlayout.createRow(unitNumberCellMLC);
        		innerlayout.createRow(materialIssue);
        		innerlayout.createRow(packMaterialIssue);
        		innerlayout.createRow(FGLotHistoryCell);
        		innerlayout.createRow(SFGLotHistoryCell);
        		innerlayout.createRow(RMConsPanelCell);
        		innerLayoutcell.addContent(innerlayout);
        		layoutUnit.createRow(innerLayoutcell);
        	}else if(PlanOrderDropBox.getValue()=="Deleted PlanOrders"){
        		innerlayout.removeAllRows();
        		getDeletedPOs();
        	}else{
        		innerlayout.removeAllRows();
        	}
        });
        /////////////////////////////////////////////////////////////////
        PlanOrderNumberLabel = new sap.ui.commons.Label({
            text: "Plan Order Number:"
        });
        PlanOrderNumberTF = new sap.ui.commons.TextField();
        unitNumberBtn = new sap.ui.commons.Button({
            text: "Search History",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (PlanOrderNumberTF.getValue() != null && PlanOrderNumberTF.getValue() != '' && PlanOrderNumberTF.getValue() != undefined) {
                    wipUnitHistoryTable.clearSelection();
                    packMaterialIssuedTable.destroyNoData();
                    packMaterialIssuedTable.clearSelection();
                    packMaterialIssuedTable.destroyColumns();
                    consumptionTable.destroyNoData();
                    consumptionTable.clearSelection();
                    consumptionTable.destroyColumns();
                    MaterialIssuedTable.destroyNoData();
                    MaterialIssuedTable.clearSelection();
                    FGLotHistoryTable.destroyNoData();
                    FGLotHistoryTable.destroyColumns();
                    FGLotHistoryTable.clearSelection();
                    SFGLotHistoryTable.destroyColumns();
                    SFGLotHistoryTable.clearSelection();
                    clearallFields();
                    wipUnitHistoryTable.clearSelection();
                    onChangeUnitNumber(PlanOrderNumberTF.getValue());
                    masterIssuedFilter(PlanOrderNumberTF.getValue());
                    ConsumptionSummary(PlanOrderNumberTF.getValue());
                    packingMasterIssuedFilter(PlanOrderNumberTF.getValue());
                } else {
                    mbox("ERROR", "Plan Order Number", "Please Enter Any Plan Order Number.");
                }
            }
        });
        wipUnitHistoryTable = new sap.ui.table.DataTable({
            width: '1250px',
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            navigationMode: sap.ui.table.NavigationMode.Scrollbar,
            editable: true,
        });
        ServerResponse.setText("");

        function clearallFields() {
            wipUnitHistoryTable.unbindRows();
            wipUnitHistoryTable.clearSelection();
            MaterialIssuedTable.destroyNoData();
            MaterialIssuedTable.clearSelection();
            FGLotHistoryTable.destroyNoData();
            FGLotHistoryTable.clearSelection();
            SFGLotHistoryTable.destroyNoData();
            SFGLotHistoryTable.clearSelection();
        }
        wipUnitHistoryTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = wipUnitHistoryTable.getModel();
            var plnOrdNum = data.getProperty("PlannedOrderNumber/PlanOrderNumber", selectedRowIndex);
            var unitnumber = data.getProperty("OrderNumber", selectedRowIndex);
            console.log("plnOrdNum: " + plnOrdNum);
            console.log("unit number in Row Select : " + unitnumber);
            wipUnitHistoryTable.clearSelection();
            MaterialIssuedTable.destroyNoData();
            MaterialIssuedTable.clearSelection();
            FGLotHistoryTable.destroyColumns();
            FGLotHistoryTable.clearSelection();
            SFGLotHistoryTable.destroyColumns();
            SFGLotHistoryTable.clearSelection();
            ConsumptionSummary(plnOrdNum);
            masterIssuedFilter(plnOrdNum);
            if (unitnumber != null && unitnumber != undefined && unitnumber != '' && unitnumber.startsWith("FG")) {
                console.log('In FG if');
                SFGLotHistoryTablePrint = null;
                FGLOTHistory(unitnumber);
            } else if (unitnumber != null && unitnumber != undefined && unitnumber != '' && unitnumber.startsWith("SFG")) {
                console.log('In SFG if');
                FGLotHistoryTablePrint = null;
                SFGLOTHistory(unitnumber);
            }
            packingMasterIssuedFilter(plnOrdNum);
        });

        function onChangeUnitNumber(PONumber) {
        	unitDatavalue1=[];
        	//alert("onChangeUnitNumber");
            clearallFields();
            ServerResponse.setText("");
            var viewData = {};
            viewData.EntityName = "WorkOrderApprovalStatus";
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }, {
                ColumnName: "ModifiedTime"
            }];
            if (PONumber != null && PONumber != '') viewData.Match = {
                PlannedOrderNumber: {
                    PlanOrderNumber: PONumber
                }
            };
            viewData.OrderBy = [{
                ColumnName: "PlannedOrderNumber.PlanOrderNumber",
                Desc: false
            }];
            viewData.Projection = UNIT_STATUS_PROJECTION;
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
                    console.log("PONumber : ", PONumber);
                    console.log("Plan Order History Table Data: ", unitDatavalue);
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        planOrdrHistory = unitDatavalue;
                        console.log("PONumber : ", PONumber);
                        if (PONumber != null && PONumber != '') {
                            console.log("Plan Order History Table Data: ", unitDatavalue);
                            if (unitDatavalue != null && unitDatavalue.length > 0) {
                                console.log("Inside: ", ordrNmbr);
                                fgordrNmbr = '';
                                sfgordrNmbr = '';
                                selctedOrdrNmbr = '';
                                for (var i = 0; i < unitDatavalue.length; i++) {
                                    console.log("Inside for: ", unitDatavalue[i].OrderNumber);
                                    if (unitDatavalue[i].OrderNumber != null && unitDatavalue[i].OrderNumber != undefined && unitDatavalue[i].OrderNumber != '' && unitDatavalue[i].OrderNumber.startsWith("FG")) {
                                        console.log('In FG if');
                                        if (i == 0 || fgordrNmbr == '') {
                                            fgordrNmbr = unitDatavalue[i].OrderNumber;
                                        }
                                        if (selctedOrdrNmbr != null && selctedOrdrNmbr != '' && selctedOrdrNmbr != undefined) {
                                            selctedOrdrNmbr = selctedOrdrNmbr + '\',\'' + unitDatavalue[i].OrderNumber;
                                        } else {
                                            selctedOrdrNmbr = unitDatavalue[i].OrderNumber;
                                        }
                                        SFGLotHistoryTablePrint = null;
                                        FGLOTHistory(unitDatavalue[i].OrderNumber);
                                    } else if (unitDatavalue[i].OrderNumber != null && unitDatavalue[i].OrderNumber != undefined && unitDatavalue[i].OrderNumber != '' && unitDatavalue[i].OrderNumber.startsWith("SFG")) {
                                        console.log('In SFG if');
                                        if (i == 0 || sfgordrNmbr == '') {
                                            sfgordrNmbr = unitDatavalue[i].OrderNumber;
                                        }
                                        FGLotHistoryTablePrint = null;
                                        SFGLOTHistory(unitDatavalue[i].OrderNumber);
                                        selctedOrdrNmbr = unitDatavalue[i].OrderNumber;
                                    }
                                }
                                console.log("fgordrNmbr; ", fgordrNmbr);
                                console.log("sfgordrNmbr; ", sfgordrNmbr);
                            } else {
                                ordrNmbrVar = unitDatavalue.OrderNumber;
                                console.log("ordrNmbrVar :", ordrNmbrVar);
                            }
                            console.log("selctedOrdrNmbr :-->", selctedOrdrNmbr);
                        };
                        var unitHistoryModel = new sap.ui.model.json.JSONModel();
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
                        wipUnitHistoryTable.bindRows("/rowvalue");
                    } else {
                        ServerResponse.setText("Invalid Plan Order Number");
                        clearallFields();
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function masterIssuedFilter(PONum) {
            clearallFields();
            var viewData = {};
            viewData.EntityName = "Weighing";
            viewData.Limit = 500;
            if (PONum != null && PONum != undefined && PONum != '') {
                viewData.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: PONum,
                    ConType: "and"
                }];
                
                viewData.OrderBy = [{
                    ColumnName: "BatchNo",
                    Desc: true
                }];
            }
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
                    MaterialIssuedTablePrintData = datavalue;
                    if (datavalue.length > 0) {
                        ServerResponse.setText("");
                        materialIssuedModel.setData({
                            rows: datavalue,
                            materialIssuedCols: materialIssuedCols
                        });
                        MaterialIssuedTable.setModel(materialIssuedModel);
                        MaterialIssuedTable.bindAggregation("columns", "/materialIssuedCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        MaterialIssuedTable.bindRows("/rows");
                    } else {
                        MaterialIssuedTable.bindRows("");
                    }
                }
            });
        }

        function packingMasterIssuedFilter(PONum) {
            clearallFields();
            console.log("PackWeighing1:", PONum);
            var viewData = {};
            viewData.EntityName = "PackWeighing";
            viewData.Limit = 500;
            if (PONum != null && PONum != undefined && PONum != '') {
                viewData.Condition = [{
                    ColumnName: "PlanOrder",
                    Value: PONum,
                    ConType: "and"
                }];
            }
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
                    console.log("PackWeighing:", datavalue);
                    materialIssuedPrintData = datavalue;
                    if (datavalue.length > 0) {
                        ServerResponse.setText("");
                        packmaterialIssuedModel.setData({
                            rows: datavalue,
                            packMaterialIssuedCols: packMaterialIssuedCols
                        });
                        packMaterialIssuedTable.setModel(packmaterialIssuedModel);
                        packMaterialIssuedTable.bindAggregation("columns", "/packMaterialIssuedCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        packMaterialIssuedTable.bindRows("/rows");
                    } else {
                        packMaterialIssuedTable.bindRows("");
                    }
                }
            });
        }
        var unitDatavalue1=[];
        function FGLOTHistory(orderNumber) {
        	
        	//alert("in");
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            console.log('orderNumber in FGLOTHistory: ', orderNumber);
            viewData.Match = {
                UnitKey: {
                    OrderItemObj: {
                        OrderKey: {
                            OrderNumber: orderNumber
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
                    //alert(unitDatavalue.length);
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
        }

        function SFGLOTHistory(orderNumber) {
            console.log('orderNumber in SFGLOTHistory: ', orderNumber);
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = {
                UnitKey: {
                    OrderItemObj: {
                        OrderKey: {
                            OrderNumber: orderNumber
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
                    SFGLotHistoryTablePrint = unitDatavalue;
                    console.log("unitDatavalue", unitDatavalue);
                    SFGLotHistoryModel.setData({
                        rowvalue: unitDatavalue,
                        SFGHistoryCols: SFGHistoryCols
                    });
                    SFGLotHistoryTable.setModel(SFGLotHistoryModel);
                    SFGLotHistoryTable.bindAggregation("columns", "/SFGHistoryCols/cols", function(sId, oContext) {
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
                    SFGLotHistoryTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        //Consuption table start
        function ConsumptionSummary(orderNumber) {
            var viewData = {};
            viewData.EntityName = "ConsumptionRecord";
            console.log('In consumption Record', orderNumber);
            viewData.Projection = {
                ConsumedPart: {
                    PartName: true
                },
                BomItemKey: {
                    BomItemName: true,
                    Sequence: true
                },
                ConsumedQty: true,
                PlannedQty: true,
                PartSerial: true,
                ConsumptionStartTime: true,
                ConsumptionEndTime: true,
                WorkflowKey: {
                    WorkflowName: true
                },
                Operation: true,
                UserName: true,
                Comments: true,
                UnitKey: {
                	UnitNumber: true
                }
            };
            viewData.Match = {
                UnitKey: {
                    OrderItemObj: {
                        OrderKey: {
                            PlannedOrderNumber: {
                                PlanOrderNumber: orderNumber
                            }
                        }
                    }
                }
            };
            viewData.TimeZone = [{
                ColumnName: "ConsumptionStartTime"
            }, {
                ColumnName: "ConsumptionEndTime"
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
                success: function(data) {
                    console.log("consiotion Data--", data);
                    consumptionPrint = data;
                    consumptionModel.setData({
                        consumptionRows: data,
                        consumptionCols: consumptionCols
                    });
                    consumptionTable.setModel(consumptionModel);
                    consumptionTable.bindAggregation("columns", "/consumptionCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    consumptionTable.setVisibleRowCount(data.length + 1);
                    consumptionTable.bindRows("/consumptionRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                },
            });
        }
        var wipButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (PlanOrderNumberTF.getValue() != null && PlanOrderNumberTF.getValue() != '' && PlanOrderNumberTF.getValue() != undefined) {
                    var planHistryTbl = planOrdrHistory;
                    var planHistryTbl = planOrdrHistory;
                    var wipdata = planHistryTbl[0].PlannedOrderNumber.PlanOrderNumber;
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    winprint = window.open("", "NGIMES", sOption);
                    winprint.document.write("<html>");
                    winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
                    winprint.document.write("</head>");
                    winprint.document.write("<body>");
                    winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
                    winprint.document.write('<center><h2 style="font-family:Arial;">Plan History</h2></center>');
                    winprint.document.write("<table ><tr><td><b><u>PlannedOrderNumber:" + wipdata + "</u></b></td></tr></table>");
                    winprint.document.write("<table ><tr><td>Plan Order History:</td></tr></table>");
                    //*********Start  Work Order History Print**************//*  
                    var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OrderNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartRevision</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlannedOrderNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Description</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Shift</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Factory</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Customer</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Originator</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Approver</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CreationTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ModifiedTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "</tr>";
                    for (var windex = 0; windex < planHistryTbl.length; windex++) {
                        if (planHistryTbl[windex].PlannedOrderNumber.Description != null && planHistryTbl[windex].PlannedOrderNumber.Description != undefined) {
                            DescriptionValue = planHistryTbl[windex].PlannedOrderNumber.Description
                        } else {
                            DescriptionValue = "";
                        }
                        if (planHistryTbl[windex].PlannedOrderNumber.Shift != null && planHistryTbl[windex].PlannedOrderNumber.Shift != undefined) {
                            ShiftValue = planHistryTbl[windex].PlannedOrderNumber.Shift
                        } else {
                            ShiftValue = "";
                        }
                        if (planHistryTbl[windex].PlannedOrderNumber.FactoryKey.FactoryName != null && planHistryTbl[windex].PlannedOrderNumber.FactoryKey.FactoryName != undefined) {
                            Factory_Name = planHistryTbl[windex].PlannedOrderNumber.FactoryKey.FactoryName
                        } else {
                            Factory_Name = "";
                        }
                        if (planHistryTbl[windex].PlannedOrderNumber.CustomerKey.CustomerName != null && planHistryTbl[windex].PlannedOrderNumber.CustomerKey.CustomerName != undefined) {
                            Customer_Name = planHistryTbl[windex].PlannedOrderNumber.CustomerKey.CustomerName
                        } else {
                            Customer_Name = "";
                        }
                        if (planHistryTbl[windex].Originator != null && planHistryTbl[windex].Originator != undefined) {
                            OriginatorValue = planHistryTbl[windex].Originator
                        } else {
                            OriginatorValue = "";
                        }
                        if (planHistryTbl[windex].Approver != null && planHistryTbl[windex].Approver != undefined) {
                            Approve = planHistryTbl[windex].Approver
                        } else {
                            Approve = "";
                        }
                        if (planHistryTbl[windex].CreationTime != null && planHistryTbl[windex].CreationTime != undefined) {
                            Creation_Time = planHistryTbl[windex].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (planHistryTbl[windex].ModifiedTime != null && planHistryTbl[windex].ModifiedTime != undefined) {
                            Modified_Time = planHistryTbl[windex].ModifiedTime
                        } else {
                            Modified_Time = "";
                        }
                        if (planHistryTbl[windex].Status != null && planHistryTbl[windex].Status != undefined) {
                            StatusValue = planHistryTbl[windex].Status
                        } else {
                            StatusValue = "";
                        }
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (planHistryTbl[windex].OrderNumber) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (planHistryTbl[windex].PartName) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (planHistryTbl[windex].PartRevision) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (planHistryTbl[windex].PlannedOrderNumber.PlanOrderNumber) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DescriptionValue) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ShiftValue) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Factory_Name) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Customer_Name) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (OriginatorValue) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Approve) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Modified_Time) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusValue) + "</td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table1);
                    // table Plan Order History end
                    // Tabe Material Issued Summary start
                    winprint.document.write("<table ><tr><td></td></tr><tr><td> Material Issued Summary:</td></tr></table>");
                    var table2 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Planned Order Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Recommended Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actual Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gross Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Tare Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "</tr>";
                    for (var windex = 0; windex < MaterialIssuedTablePrintData.length; windex++) {
                        if (MaterialIssuedTablePrintData[windex].BatchNo != null && MaterialIssuedTablePrintData[windex].BatchNo != undefined) {
                            Batch_No = MaterialIssuedTablePrintData[windex].BatchNo
                        } else {
                            Batch_No = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].ReceivingBatchNumber != null && MaterialIssuedTablePrintData[windex].ReceivingBatchNumber != undefined) {
                            Receiving_BatchNumber = MaterialIssuedTablePrintData[windex].ReceivingBatchNumber
                        } else {
                            Receiving_BatchNumber = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].PlanOrder != null && MaterialIssuedTablePrintData[windex].PlanOrder != undefined) {
                            Plan_Order = MaterialIssuedTablePrintData[windex].PlanOrder
                        } else {
                            Plan_Order = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].IngredientName != null && MaterialIssuedTablePrintData[windex].IngredientName != undefined) {
                            Ingredient_Name = MaterialIssuedTablePrintData[windex].IngredientName
                        } else {
                            Ingredient_Name = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].RecommendedWeight != null && MaterialIssuedTablePrintData[windex].RecommendedWeight != undefined) {
                            Recommended_Weight = MaterialIssuedTablePrintData[windex].RecommendedWeight
                        } else {
                            Recommended_Weight = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].ActualWeight != null && MaterialIssuedTablePrintData[windex].ActualWeight != undefined) {
                            Actual_Weight = MaterialIssuedTablePrintData[windex].ActualWeight
                        } else {
                            Actual_Weight = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].GrossWeight != null && MaterialIssuedTablePrintData[windex].GrossWeight != undefined) {
                            Gross_Weight = MaterialIssuedTablePrintData[windex].GrossWeight
                        } else {
                            Gross_Weight = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].TareWeight != null && MaterialIssuedTablePrintData[windex].TareWeight != undefined) {
                            Tare_Weight = MaterialIssuedTablePrintData[windex].TareWeight
                        } else {
                            Tare_Weight = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].EquipmentName != null && MaterialIssuedTablePrintData[windex].EquipmentName != undefined) {
                            Equipment_Name = MaterialIssuedTablePrintData[windex].EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (MaterialIssuedTablePrintData[windex].Status != null && MaterialIssuedTablePrintData[windex].Status != undefined) {
                            StatusValue = MaterialIssuedTablePrintData[windex].Status
                        } else {
                            StatusValue = "";
                        }
                        table2 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MaterialIssuedTablePrintData[windex].PartKey.PartName) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_No) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ingredient_Name) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusValue) + "</td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table2);
                    // Table Material Issued Summary End
                    // Tabe Packing Material Issued Summary start
                    winprint.document.write("<table ><tr><td></td></tr><tr><td> Packing Material Issued Summary:</td></tr></table>");
                    var table3 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Packing Material Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Planned Order Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Recommended Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actual Weightt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gross Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Tare Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "</tr>"
                    for (var windex = 0; windex < materialIssuedPrintData.length; windex++) {
                        if (materialIssuedPrintData[windex].BatchNo != null && materialIssuedPrintData[windex].BatchNo != undefined) {
                            Batch_No = materialIssuedPrintData[windex].BatchNo
                        } else {
                            Batch_No = "";
                        }
                        if (materialIssuedPrintData[windex].ReceivingBatchNumber != null && materialIssuedPrintData[windex].ReceivingBatchNumber != undefined) {
                            Receiving_BatchNumber = materialIssuedPrintData[windex].ReceivingBatchNumber
                        } else {
                            Receiving_BatchNumber = "";
                        }
                        if (materialIssuedPrintData[windex].PlanOrder != null && materialIssuedPrintData[windex].PlanOrder != undefined) {
                            Plan_Order = materialIssuedPrintData[windex].PlanOrder
                        } else {
                            Plan_Order = "";
                        }
                        if (materialIssuedPrintData[windex].RecommendedWeight != null && materialIssuedPrintData[windex].RecommendedWeight != undefined) {
                            Recommended_Weight = materialIssuedPrintData[windex].RecommendedWeight
                        } else {
                            Recommended_Weight = "";
                        }
                        if (materialIssuedPrintData[windex].ActualWeight != null && materialIssuedPrintData[windex].ActualWeight != undefined) {
                            Actual_Weight = materialIssuedPrintData[windex].ActualWeight
                        } else {
                            Actual_Weight = "";
                        }
                        if (materialIssuedPrintData[windex].GrossWeight != null && materialIssuedPrintData[windex].GrossWeight != undefined) {
                            Gross_Weight = materialIssuedPrintData[windex].GrossWeight
                        } else {
                            Gross_Weight = "";
                        }
                        if (materialIssuedPrintData[windex].TareWeight != null && materialIssuedPrintData[windex].TareWeight != undefined) {
                            Tare_Weight = materialIssuedPrintData[windex].TareWeight
                        } else {
                            Tare_Weight = "";
                        }
                        if (materialIssuedPrintData[windex].Status != null && materialIssuedPrintData[windex].Status != undefined) {
                            StatusValue = materialIssuedPrintData[windex].Status
                        } else {
                            StatusValue = "";
                        }
                        table3 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialIssuedPrintData[windex].PartKey.PackingMaterialName) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_No) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross_Weight) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare_Weight) + "</td>" +
                            //"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(Equipment_Name)+"</td>"+
                            "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusValue) + "</td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table3);
                    // Table Packing Material Issued Summary End
                    //------------------------------------------------------------------------------------------------------------------------------------------					   
                    // Tabe FG Lot History start
                    winprint.document.write("<table ><tr><td></td></tr><tr><td> FG Lot History:</td></tr></table>");
                    var table4 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LOT Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                    if (FGLotHistoryTablePrint != null && FGLotHistoryTablePrint != undefined) {
                        for (var windex = 0; windex < FGLotHistoryTablePrint.length; windex++) {
                            if (FGLotHistoryTablePrint[windex].Transactions.EquipmentName != null && FGLotHistoryTablePrint[windex].Transactions.EquipmentName != undefined) {
                                Equipment_Name = FGLotHistoryTablePrint[windex].Transactions.EquipmentName
                            } else {
                                Equipment_Name = "";
                            }
                            if (FGLotHistoryTablePrint[windex].Transactions.ProductionLine != null && FGLotHistoryTablePrint[windex].Transactions.ProductionLine != undefined) {
                                Production_Line = FGLotHistoryTablePrint[windex].Transactions.ProductionLine
                            } else {
                                Production_Line = "";
                            }
                            if (FGLotHistoryTablePrint[windex].Status != null && FGLotHistoryTablePrint[windex].Status != undefined) {
                                StatusData = FGLotHistoryTablePrint[windex].Status
                            } else {
                                StatusData = "";
                            }
                            if (FGLotHistoryTablePrint[windex].CurrentOperationName != null && FGLotHistoryTablePrint[windex].CurrentOperationName != undefined) {
                                Current_OperationName = FGLotHistoryTablePrint[windex].CurrentOperationName
                            } else {
                                Current_OperationName = "";
                            }
                            if (FGLotHistoryTablePrint[windex].QtyCreated != null && FGLotHistoryTablePrint[windex].QtyCreated != undefined) {
                                Qty_Created = FGLotHistoryTablePrint[windex].QtyCreated
                            } else {
                                Qty_Created = "";
                            }
                            if (FGLotHistoryTablePrint[windex].QtyStarted != null && FGLotHistoryTablePrint[windex].QtyStarted != undefined) {
                                Qty_Started = FGLotHistoryTablePrint[windex].QtyStarted
                            } else {
                                Qty_Started = "";
                            }
                            if (FGLotHistoryTablePrint[windex].QtyCompleted != null && FGLotHistoryTablePrint[windex].QtyCompleted != undefined) {
                                Qty_Completed = FGLotHistoryTablePrint[windex].QtyCompleted
                            } else {
                                Qty_Completed = "";
                            }
                            if (FGLotHistoryTablePrint[windex].Transactions.EmployeeId != null && FGLotHistoryTablePrint[windex].Transactions.EmployeeId != undefined) {
                                Employee_Id = FGLotHistoryTablePrint[windex].Transactions.EmployeeId
                            } else {
                                Employee_Id = "";
                            }
                            if (FGLotHistoryTablePrint[windex].ESignature != null && FGLotHistoryTablePrint[windex].ESignature != undefined) {
                                E_Signature = FGLotHistoryTablePrint[windex].ESignature
                            } else {
                                E_Signature = "";
                            }
                            table4 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'></td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (FGLotHistoryTablePrint[windex].UnitKey.UnitNumber) + "</td>";
                            table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> " + (FGLotHistoryTablePrint[windex].CreationTime) + "</td>";
                            table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + "</td>";
                            table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + "</td>";
                            table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (E_Signature) + "</td>" + '</tr>';
                        }
                    } else {
                        table4 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'></td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>  </td>";
                        table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table4 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table4);
                    // Table FG Lot History End
                    // Tabe SFG Lot History start
                    winprint.document.write("<table ><tr><td></td></tr><tr><td> SFG Lot History:</td></tr></table>");
                    var table5 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LOT Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                    if (SFGLotHistoryTablePrint != null && SFGLotHistoryTablePrint != undefined) {
                        for (var windex = 0; windex < SFGLotHistoryTablePrint.length; windex++) {
                            if (SFGLotHistoryTablePrint[windex].Transactions.EquipmentName != null && SFGLotHistoryTablePrint[windex].Transactions.EquipmentName != undefined) {
                                Equipment_Name = SFGLotHistoryTablePrint[windex].Transactions.EquipmentName
                            } else {
                                Equipment_Name = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].Transactions.ProductionLine != null && SFGLotHistoryTablePrint[windex].Transactions.ProductionLine != undefined) {
                                Production_Line = SFGLotHistoryTablePrint[windex].Transactions.ProductionLine
                            } else {
                                Production_Line = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].Status != null && SFGLotHistoryTablePrint[windex].Status != undefined) {
                                StatusData = SFGLotHistoryTablePrint[windex].Status
                            } else {
                                StatusData = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].CurrentOperationName != null && SFGLotHistoryTablePrint[windex].CurrentOperationName != undefined) {
                                Current_OperationName = SFGLotHistoryTablePrint[windex].CurrentOperationName
                            } else {
                                Current_OperationName = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].QtyCreated != null && SFGLotHistoryTablePrint[windex].QtyCreated != undefined) {
                                Qty_Created = SFGLotHistoryTablePrint[windex].QtyCreated
                            } else {
                                Qty_Created = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].QtyStarted != null && SFGLotHistoryTablePrint[windex].QtyStarted != undefined) {
                                Qty_Started = SFGLotHistoryTablePrint[windex].QtyStarted
                            } else {
                                Qty_Started = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].QtyCompleted != null && SFGLotHistoryTablePrint[windex].QtyCompleted != undefined) {
                                Qty_Completed = SFGLotHistoryTablePrint[windex].QtyCompleted
                            } else {
                                Qty_Completed = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].Transactions.EmployeeId != null && SFGLotHistoryTablePrint[windex].Transactions.EmployeeId != undefined) {
                                Employee_Id = SFGLotHistoryTablePrint[windex].Transactions.EmployeeId
                            } else {
                                Employee_Id = "";
                            }
                            if (SFGLotHistoryTablePrint[windex].ESignature != null && SFGLotHistoryTablePrint[windex].ESignature != undefined) {
                                E_Signature = SFGLotHistoryTablePrint[windex].ESignature
                            } else {
                                E_Signature = "";
                            }
                            table5 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'></td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (SFGLotHistoryTablePrint[windex].UnitKey.UnitNumber) + "</td>";
                            table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> " + (SFGLotHistoryTablePrint[windex].CreationTime) + "</td>";
                            table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + "</td>";
                            table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + "</td>";
                            table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (E_Signature) + "</td>" + '</tr>';
                        }
                    } else {
                        table5 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'></td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>  </td>";
                        table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table5 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table5);
                    // Table SFG Lot History End
                    // Tabe Raw Material Consumption Summary start
                    winprint.document.write("<table ><tr><td></td></tr><tr><td> Raw Material Consumption Summary:</td></tr></table>");
                    var table6 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartSerial</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Bom Item Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ConsumedQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlannedQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Consumption Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Workflow Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>User Name</th>" + "</tr>";
                    if (consumptionPrint != null && consumptionPrint != undefined) {
                        for (var windex = 0; windex < consumptionPrint.length; windex++) {
                            console.log('windex: ', windex);
                            console.log('consumptionPrint: ', consumptionPrint);
                            //MYCODE START
                            if (consumptionPrint[windex].PartSerial != null && consumptionPrint[windex].PartSerial != undefined) {
                                Part_Serial = consumptionPrint[windex].PartSerial
                            } else {
                                Part_Serial = "";
                            }
                            if (consumptionPrint[windex].ConsumedPart.PartName != null && consumptionPrint[windex].ConsumedPart.PartName != undefined) {
                                Part_Name = consumptionPrint[windex].ConsumedPart.PartName
                            } else {
                                Part_Name = "";
                            }
                            if (consumptionPrint[windex].BomItemKey.BomItemName != null && consumptionPrint[windex].BomItemKey.BomItemName != undefined) {
                                BomItem_Name = consumptionPrint[windex].BomItemKey.BomItemName
                            } else {
                                BomItem_Name = "";
                            }
                            if (consumptionPrint[windex].ConsumedQty != null && consumptionPrint[windex].ConsumedQty != undefined) {
                                Consumed_Qty = consumptionPrint[windex].ConsumedQty
                            } else {
                                Consumed_Qty = "";
                            }
                            if (consumptionPrint[windex].PlannedQty != null && consumptionPrint[windex].PlannedQty != undefined) {
                                Planned_Qty = consumptionPrint[windex].PlannedQty
                            } else {
                                Planned_Qty = "";
                            }
                            if (consumptionPrint[windex].ConsumptionStartTime != null && consumptionPrint[windex].ConsumptionStartTime != undefined) {
                                Consumption_StartTime = consumptionPrint[windex].ConsumptionStartTime
                            } else {
                                Consumption_StartTime = "";
                            }
                            if (consumptionPrint[windex].WorkflowKey.WorkflowName != null && consumptionPrint[windex].WorkflowKey.WorkflowName != undefined) {
                                Workflow_Name = consumptionPrint[windex].WorkflowKey.WorkflowName
                            } else {
                                Workflow_Name = "";
                            }
                            if (consumptionPrint[windex].Operation != null && consumptionPrint[windex].Operation != undefined) {
                                OperationData = consumptionPrint[windex].Operation
                            } else {
                                OperationData = "";
                            }
                            if (consumptionPrint[windex].Comments != null && consumptionPrint[windex].Comments != undefined) {
                                CommentsData = consumptionPrint[windex].Comments
                            } else {
                                CommentsData = "";
                            }
                            if (consumptionPrint[windex].UserName != null && consumptionPrint[windex].UserName != undefined) {
                                User_Name = consumptionPrint[windex].UserName
                            } else {
                                User_Name = "";
                            }
                            table6 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Serial) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> " + (BomItem_Name) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumed_Qty) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Planned_Qty) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumption_StartTime) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Workflow_Name) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (OperationData) + "</td>";
                            table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentsData) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (User_Name) + "</td>" + '</tr>';
                        }
                    } else {
                        table6 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'></td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>  </td>";
                        table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                        table6 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>" + '</tr>';
                    }
                    winprint.document.write('</table><br><br>');
                    winprint.document.write(table6);
                    // Table Raw Material Consumption Summary End
                    winprint.document.write('</body></html>');
                    winprint.window.stop();
                } else {
                    mbox("ERROR", "Plan Order Number", "Please Enter Any Plan Order Number.");
                }
            }
        });

        function updatePDFQuery(oper, cond1) {
            var param = cond1;
            if (param != "") {
                var viewData = {};
                viewData.FormName = 'Plan History';
                viewData.QueryName = 'PlanOrderHistory_Query';
                viewData.Operation = oper;
                viewData.paramVar = param;
                viewData.slctdOrdrNmbr = selctedOrdrNmbr;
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
            } else {}
        }
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (PlanOrderNumberTF.getValue() != null && PlanOrderNumberTF.getValue() != '' && PlanOrderNumberTF.getValue() != undefined) {
                    updatePDFQuery('reset', PlanOrderNumberTF.getValue());
                    updatePDFQuery('update', PlanOrderNumberTF.getValue());
                    var pdfData = "Plan History";
                    var dbdet = schemaPackName;
                    var dsdet = schemaPackName;
                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                    aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                    aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                    aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                    aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                    console.log('2 after pdfConnection', aUrl1);
                    window.open(aUrl1);
                } else {
                    mbox("ERROR", "Plan Order Number", "Please Enter Any Plan Order Number.");
                }
            }
        });
        //layoutUnit.createRow(PlanOrderNumberLabel, PlanOrderNumberTF, unitNumberBtn, "", wipButton, pdfButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        //layoutUnit.createRow(serverResponseMLC);
        var panel = new sap.ui.commons.Panel();
        panel.setTitle(new sap.ui.core.Title({
            text: "Plan Order History"
        }));
        panel.removeAllContent();
        panel.addContent(wipUnitHistoryTable);
        var unitNumberCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitNumberCellMLC.setColSpan(10);
        unitNumberCellMLC.addContent(panel);
        var panel1 = new sap.ui.commons.Panel();
        panel1.setTitle(new sap.ui.core.Title({
            text: "Material Issued Summary"
        }));
        panel1.removeAllContent();
        panel1.addContent(MaterialIssuedTable);
        materialIssue = new sap.ui.commons.layout.MatrixLayoutCell();
        materialIssue.setColSpan(10);
        materialIssue.addContent(panel1);
        var FGLOTHistoryPanel = new sap.ui.commons.Panel();
        FGLOTHistoryPanel.setTitle(new sap.ui.core.Title({
            text: "FG Lot History"
        }));
        FGLOTHistoryPanel.removeAllContent();
        FGLOTHistoryPanel.addContent(FGLotHistoryTable);
        var FGLotHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        FGLotHistoryCell.setColSpan(10);
        FGLotHistoryCell.addContent(FGLOTHistoryPanel);
        var SFGLOTHistoryPanel = new sap.ui.commons.Panel();
        SFGLOTHistoryPanel.setTitle(new sap.ui.core.Title({
            text: "SFG Lot History"
        }));
        SFGLOTHistoryPanel.removeAllContent();
        SFGLOTHistoryPanel.addContent(SFGLotHistoryTable);
        var SFGLotHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        SFGLotHistoryCell.setColSpan(10);
        SFGLotHistoryCell.addContent(SFGLOTHistoryPanel);
        //Raw Material consumption summary -- start
        var RMConsPanel = new sap.ui.commons.Panel();
        RMConsPanel.setTitle(new sap.ui.core.Title({
            text: "Raw Material Consumption Summary"
        }));
        RMConsPanel.removeAllContent();
        RMConsPanel.addContent(consumptionTable);
        var RMConsPanelCell = new sap.ui.commons.layout.MatrixLayoutCell();
        RMConsPanelCell.setColSpan(10);
        RMConsPanelCell.addContent(RMConsPanel);
        //Raw Material consumption summary -- end
        var packingIssuepanel1 = new sap.ui.commons.Panel();
        packingIssuepanel1.setTitle(new sap.ui.core.Title({
            text: "Packing Material Issued Summary"
        }));
        packingIssuepanel1.removeAllContent();
        packingIssuepanel1.addContent(packMaterialIssuedTable);
        packMaterialIssue = new sap.ui.commons.layout.MatrixLayoutCell();
        packMaterialIssue.setColSpan(10);
        packMaterialIssue.addContent(packingIssuepanel1);
        layoutUnit.createRow("","",PlanOrderDropLabel,PlanOrderDropBox);
        
        /*layoutUnit.createRow(unitNumberCellMLC);
        layoutUnit.createRow(materialIssue);
        layoutUnit.createRow(packMaterialIssue);
        layoutUnit.createRow(FGLotHistoryCell);
        layoutUnit.createRow(SFGLotHistoryCell);
        layoutUnit.createRow(RMConsPanelCell);*/
        return layoutUnit;
    }
});