var BMR_ORDER_UNIT_KEY = null;
sap.ui.jsview("com.atachi.base.shopfloor.BMR", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.BMR";
    },
    createContent: function(oController) {
        console.log('Screen BMR.view');
        var lotSplittedCols = null;
        var lossGainCols = null;
        var unitHistoryCols = null;
        var lothistoryPrint = null;
        var weighingPrint = null;
        var serializedLotPrint = null;
        var lotlgPrint = null;
        var lotsplitPrint = null;
        var serializedLotCols = null;
        var lotAllObject = [];
        unitHistoryCols = {
            "cols": [{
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
            IngredientName: true
        };
        serializedLotCols = {
            "cols": [{
                "ColumnName": "LotNumber",
                "BindingAttribute": "UnitKey/UnitNumber",
                "width": "130px"
            }, {
                "ColumnName": "ProcessedAs",
                "BindingAttribute": "ProcessedAs",
                "width": "130px"
            }, {
                "ColumnName": "Creation Time",
                "BindingAttribute": "CreationTime",
                "width": "150px"
            }, {
                "ColumnName": "Equipment Name",
                "BindingAttribute": "Transactions/EquipmentName",
                "width": "100px"
            }, {
                "ColumnName": "Production Line",
                "BindingAttribute": "Transactions/ProductionLine",
                "width": "130px"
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
            }]
        };
        lotSplittedCols = {
            "cols": [{
                "ColumnName": "LotNumber",
                "BindingAttribute": "UnitKey/UnitNumber",
                "width": "130px"
            }, {
                "ColumnName": "ChildLotNumber",
                "BindingAttribute": "ChildLotNumber",
                "width": "140px"
            }, {
                "ColumnName": "ChildSequence",
                "BindingAttribute": "ChildSequence",
                "width": "100px"
            }, {
                "ColumnName": "SplitLevel",
                "BindingAttribute": "SplitLevel",
                "width": "100px"
            }, {
                "ColumnName": "MergedWithParent",
                "BindingAttribute": "MergedWithParent",
                "width": "130px"
            }, {
                "ColumnName": "LotQuantity",
                "BindingAttribute": "LotQuantity",
                "width": "100px"
            }, {
                "ColumnName": "Ancestor",
                "BindingAttribute": "Ancestor",
                "width": "100px"
            }, {
                "ColumnName": "SplitAtOperation",
                "BindingAttribute": "SplitAtOperation",
                "width": "130px"
            }, {
                "ColumnName": "MergedAtOperation",
                "BindingAttribute": "MergedAtOperation",
                "width": "130px"
            }, {
                "ColumnName": "EqualSplit",
                "BindingAttribute": "EqualSplit",
                "width": "100px"
            }, ]
        };
        lossGainCols = {
            "cols": [{
                "ColumnName": "LotNumber",
                "BindingAttribute": "LotNumber",
                "width": "130px"
            }, {
                "ColumnName": "OperationName",
                "BindingAttribute": "OperationName",
                "width": "140px"
            }, {
                "ColumnName": "UserName",
                "BindingAttribute": "UserName",
                "width": "100px"
            }, {
                "ColumnName": "ContextKey",
                "BindingAttribute": "ContextKey/ContextId",
                "width": "75px"
            }, {
                "ColumnName": "Loss",
                "BindingAttribute": "Loss",
                "width": "50px"
            }, {
                "ColumnName": "Gain",
                "BindingAttribute": "Gain",
                "width": "50px"
            }, {
                "ColumnName": "ReasonCodeName",
                "BindingAttribute": "ReasonCodeName",
                "width": "130px"
            }, {
                "ColumnName": "AdjustmentDate",
                "BindingAttribute": "AdjustmentDate",
                "width": "130px"
            }, {
                "ColumnName": "CurrentQuantity",
                "BindingAttribute": "CurrentQuantity",
                "width": "130px"
            }, {
                "ColumnName": "OriginalQuantity",
                "BindingAttribute": "OriginalQuantity",
                "width": "130px"
            }, ]
        }
        var getContent = [];
        var UNIT_HISTORY_PRO = {
            UnitKey: {
                UnitNumber: true,
                UnitKey: true,
                OrderItemObj: {
                    OrderItemNumber: true,
                    OrderKey: {
                        OrderNumber: true,
                        PlannedCompletionDate: true,
                        OrderKey: true,
                    }
                }
            },
            CurrentOperationName: true,
            QtyCreated: true,
            QtyStarted: true,
            QtyCompleted: true,
            WorkFlowName: true,
            UnitHistoryKey: true,
            Status: true,
            ESignature: true,
            CreationTime: true,
            ProcessedAs: true,
            SelfProcessingAllowed: true,
            Transactions: {
                EmployeeId: true,
                EquipmentName: true,
                ProductionLine: true,
            }
        };
        var UNIT_HISTORY_PRODUCTION = {
            UnitKey: {
                UnitNumber: true,
                OrderItemObj: {
                    OrderItemNumber: true,
                    OrderKey: {
                        OrderNumber: true,
                        PlannedCompletionDate: true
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
        var layout = null;
        var layout1 = null;
        var unitNumberLabel = null;
        var unitNumberTF = null;
        var lossGainTable = null;
        var lotSplitTable = null;
        var unitTable = null;
        var lotSerilizationStatusTable = null;
        var ServerResponse = null;
        layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px']
        });
        layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px']
        });
        unitNumberLabel = new sap.ui.commons.Label({
            text: "Lot Number:"
        });
        unitNumberTF = new sap.ui.commons.TextField({});
        var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
        var orderNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Number :"
        });
        var plannedCompletionDateTV = new sap.ui.commons.TextView()
        var plannedCompletionDateTVLabel = new sap.ui.commons.Label({
            text: "Planned Completion Date :"
        });
        var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/UnitKey/OrderItemObj/OrderItemNumber");
        var rderItemNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Item Number :"
        });
        unitNumberBtn = new sap.ui.commons.Button({
            text: "Search",
            press: function() {
                if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '') {
                    ServerResponse.setText("");
                    clearallFields();
                    unitNumberBtn.setEnabled(false);
                    getContent = [];
                    onChangeUnitNumber(unitNumberTF.getValue());
                } else ServerResponse.setText("Please Enter the Lot Number.");
            }
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        unitTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        lotSerilizationStatusTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        lotSplitTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        lossGainTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        MaterialIssuedTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        var materialIssuedModel = new sap.ui.model.json.JSONModel();
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var historyModel = new sap.ui.model.json.JSONModel();
        clearallFields();
        var conetentMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentMLC.setColSpan(10);

        function clearallFields() {
            orderNumberTV.setText("");
            rderItemNumberTV.setText("");
            plannedCompletionDateTV.setText("");
            ServerResponse.setText("");
            lossGainTable.destroyNoData();
            lossGainTable.clearSelection();
            lotSplitTable.destroyNoData();
            lotSplitTable.clearSelection();
            unitTable.destroyNoData();
            unitTable.clearSelection();
            historyModel.setData("");
            sap.ui.getCore().setModel(historyModel, "unitModelValue");
        }

        function onChangeUnitNumber(unitNumber) {
            layout1.removeAllRows();
            conetentMLC.removeContent(layout1);
            layout.removeRow(conetentMLC);
            var viewData = {};
            viewData.EntityName = "UnitHistory";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumber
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
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(unitDatavalue) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(unitDatavalue) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    unitNumberBtn.setEnabled(true);
                    lothistoryPrint = unitDatavalue;
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        plannedCompletionDateTV.setText(unitDatavalue[0].UnitKey.OrderItemObj.OrderKey.PlannedCompletionDate.split("T")[0]);
                        historyModel.setData(unitDatavalue[0]);
                        sap.ui.getCore().setModel(historyModel, "unitModelValue");
                        lothistoryButton.setEnabled(true);
                        pdfButton.setEnabled(true);
                    } else {
                        ServerResponse.setText("Invalid Lot Number.");
                        lothistoryButton.setEnabled(false);
                        pdfButton.setEnabled(false);
                    }
                    var unitHistoryModel = new sap.ui.model.json.JSONModel();
                    console.log("unitDatavalue", unitDatavalue);
                    unitHistoryModel.setData({
                        rowvalue: unitDatavalue,
                        unitHistoryCols: unitHistoryCols
                    });
                    unitTable.setModel(unitHistoryModel);
                    unitTable.bindAggregation("columns", "/unitHistoryCols/cols", function(sId, oContext) {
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
                    unitTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            BMR_ORDER_UNIT_KEY = lothistoryPrint[0].UnitKey.OrderItemObj.OrderKey.OrderKey;
            console.log('BMR_ORDER_UNIT_KEY', BMR_ORDER_UNIT_KEY);
            // To get the Plan Order Number against the Batch No
            onitDataLoad();

            function onitDataLoad() {
                var poviewData = {};
                poviewData.EntityName = "Orders";
                if (BMR_ORDER_UNIT_KEY != null && BMR_ORDER_UNIT_KEY != undefined && BMR_ORDER_UNIT_KEY != '') {
                    poviewData.Condition = [{
                        ColumnName: "OrderKey",
                        Value: BMR_ORDER_UNIT_KEY
                    }];
                }
                poviewData.Projection = {
                    PlannedOrderNumber: {
                        PlanOrderNumber: true
                    }
                };
                poviewData.schemaName = schemaPackName;
                poviewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(poviewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(podatavalue) {
                        console.log("planorderdatavalue", podatavalue);
                        planordernumber = podatavalue;
                        console.log('ponodataLoad:', planordernumber.length);
                        console.log('ponodataLoad:', planordernumber);
                        var POOrderNumber = ''
                        var viewData = {};
                        console.log('ponodataLoadonitDataLoad:', planordernumber.length)
                        if ("PlannedOrderNumber" in planordernumber[0]) POOrderNumber = planordernumber[0].PlannedOrderNumber.PlanOrderNumber;
                        console.log('planordernumber:', POOrderNumber);
                        viewData.EntityName = "Weighing";
                        viewData.Limit = 500;
                        weighingPrint = null;
                        if (POOrderNumber != null && POOrderNumber != undefined && POOrderNumber != '') {
                            viewData.Condition = [{
                                ColumnName: "PlanOrder",
                                Value: POOrderNumber
                            }];
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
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
                                    weighingPrint = datavalue;
                                    MaterialIssuedTablePrintData = datavalue;
                                    if (datavalue.length > 0) {
                                        ServerResponse.setText("");
                                        materialIssuedModel.setData({
                                            rows: datavalue,
                                            materialIssuedCols: materialIssuedCols
                                        });
                                        weighingObjects = [];
                                        var printweighingObjects = {};
                                        printweighingObjects.colums = materialIssuedCols;
                                        printweighingObjects.rows = datavalue;
                                        weighingObjects[weighingObjects.length] = printweighingObjects;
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
                                        MaterialIssuedTable.unbindRows();
                                    }
                                }
                            });
                        } else {
                            MaterialIssuedTable.unbindRows();
                        }
                    }
                });
            }
            var lotSplit = {};
            lotSplit.EntityName = "LotContents";
            if (unitNumber != null)
                if (unitNumber.split("_").length > 1) lotSplit.Match = {
                    UnitKey: {
                        UnitNumber: unitNumber
                    }
                };
                else lotSplit.Match = {
                    Ancestor: unitNumber
                };
            lotSplit.Projection = {
                UnitKey: {
                    UnitNumber: true
                },
                ChildLotNumber: true,
                ChildSequence: true,
                SplitLevel: true,
                MergedWithParent: true,
                LotQuantity: true,
                Ancestor: true,
                SplitAtOperation: true,
                MergedAtOperation: true,
                EqualSplit: true
            };
            lotSplit.schemaName = schemaPackName;
            lotSplit.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(lotSplit),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue1) {
                    lotsplitPrint = unitDatavalue1;
                    var lotSplitModel = new sap.ui.model.json.JSONModel();
                    lotSplitModel.setData({
                        rowvalue: unitDatavalue1,
                        lotSplittedCols: lotSplittedCols
                    });
                    lotSplitTable.setModel(lotSplitModel);
                    lotSplitTable.bindAggregation("columns", "/lotSplittedCols/cols", function(sId, oContext) {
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
                    lotSplitTable.bindRows("/rowvalue");
                    getContent = [];
                    getContent[getContent.length] = unitNumber;
                    if (unitDatavalue1.length > 0) {
                        for (var i = 0; i < unitDatavalue1.length; i++) {
                            console.log("unitDatavalue1[i].ChildLotNumber", getContent);
                            console.log("unitDatavalue1[i].ChildLotNumber", unitDatavalue1[i].ChildLotNumber);
                            if (!unitNumber.includes("_")) {
                                childData(unitDatavalue1[i].ChildLotNumber);
                            }
                            getContent[getContent.length] = unitDatavalue1[i].ChildLotNumber;
                        }
                        synchroizedData(getContent);
                    } else synchroizedData(getContent);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function synchroizedData(getContent) {
            console.log("getContent", getContent);
            var serializedData = {};
            serializedData.EntityName = "RuntimeUnitStatus";
            serializedData.Condition = [{
                ColumnName: "ProcessedAs",
                Value: getContent
            }];
            serializedData.TimeZone = [{
                ColumnName: "PlannedCompletionDate"
            }, {
                ColumnName: "CreationTime"
            }];
            serializedData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            serializedData.Projection = UNIT_HISTORY_PRODUCTION;
            serializedData.schemaName = schemaPackName;
            serializedData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(serializedData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(serilizedDatavalue) {
                    serializedLotPrint = serilizedDatavalue;
                    var serializedHistoryModel = new sap.ui.model.json.JSONModel();
                    console.log("unitDatavalue", serilizedDatavalue);
                    serializedHistoryModel.setData({
                        rowvalue: serilizedDatavalue,
                        serializedLotCols: serializedLotCols
                    });
                    lotSerilizationStatusTable.setModel(serializedHistoryModel);
                    lotSerilizationStatusTable.bindAggregation("columns", "/serializedLotCols/cols", function(sIdoContext) {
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
                    lotSerilizationStatusTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            var lotGain = {};
            lotGain.EntityName = "LotLossGain";
            lotGain.Condition = [{
                ColumnName: "LotNumber",
                Value: getContent
            }];
            lotGain.Projection = {
                LotNumber: true,
                OperationName: true,
                UserName: true,
                ContextKey: {
                    ContextId: true
                },
                Loss: true,
                Gain: true,
                ReasonCodeName: true,
                AdjustmentDate: true,
                CurrentQuantity: true,
                OriginalQuantity: true
            };
            lotGain.TimeZone = [{
                ColumnName: "AdjustmentDate"
            }];
            lotGain.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            lotGain.schemaName = schemaPackName;
            lotGain.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(lotGain),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue2) {
                    lotlgPrint = unitDatavalue2;
                    var lotGainLossModel = new sap.ui.model.json.JSONModel();
                    lotGainLossModel.setData({
                        rowvalue: unitDatavalue2,
                        lossGainCols: lossGainCols
                    });
                    lossGainTable.setModel(lotGainLossModel);
                    lossGainTable.bindAggregation("columns", "/lossGainCols/cols", function(sId, oContext) {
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
                    lossGainTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function childData(unitNumber) {
            serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
            var consumptionTable = new sap.ui.table.DataTable({
                visibleRowCount: 5,
                width: '1050px',
                selectionMode: sap.ui.table.SelectionMode.Single,
                editable: true,
            });
            var viewData = {};
            viewData.EntityName = "UnitHistory";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumber
                }
            };
            viewData.Projection = UNIT_HISTORY_PROJECTION;
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                    var unitHistoryModel = new sap.ui.model.json.JSONModel();
                    unitHistoryModel.setData({
                        rowvalue: unitDatavalue,
                        unitHistoryCols: unitHistoryCols
                    });
                    var printLot = {};
                    printLot.Rows = unitDatavalue;
                    lotAllObject[lotAllObject.length] = printLot;
                    console.log("lot Print data", lotAllObject);
                    consumptionTable.setModel(unitHistoryModel);
                    consumptionTable.bindAggregation("columns", "/unitHistoryCols/cols", function(sId, oContext) {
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
                    consumptionTable.bindRows("/rowvalue");
                    serverResponseDT.setColSpan(10);
                    serverResponseDT.addContent(createPanelAndAddObject(unitNumber + "/ChildLotHistory", consumptionTable));
                    layout1.createRow(serverResponseDT);
                    conetentMLC.addContent(layout1);
                    layout.createRow(conetentMLC);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function createPanel(panelDesc, panelId, contentObj) {
            var panel = new sap.ui.commons.Panel(panelId);
            panel.setTitle(new sap.ui.core.Title({
                text: panelDesc
            }));
            panel.addStyleClass("SP_EDHR_UnitHistoryTable");
            panel.removeAllContent();
            panel.addContent(contentObj);
            return panel;
        }

        function createPanelAndAddObject(panelDesc, contentObj) {
            var panel = new sap.ui.commons.Panel();
            panel.setTitle(new sap.ui.core.Title({
                text: panelDesc
            }));
            panel.addStyleClass("SP_EDHR_UnitHistoryTable");
            panel.removeAllContent();
            panel.addContent(contentObj);
            return panel;
        }

        function updatePDFQuery(oper) {
            var param = unitNumberTF.getValue();
            if (param != "") {
                var viewData = {};
                viewData.FormName = 'BMR';
                viewData.QueryName = 'BMR LotHistory_Query';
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
        var lothistoryButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (validate()) {
                    var lothistoryData = null;
                    var lotsplitData = null;
                    var lotlgData = null;
                    var SerializedLotData = null;
                    var weighingData = null;
                    lothistoryData = lothistoryPrint;
                    lotsplitData = lotsplitPrint;
                    lotlgData = lotlgPrint;
                    weighingData = weighingPrint;
                    SerializedLotData = serializedLotPrint;
                    var lotNumber = unitNumberTF.getValue();
                    var orderNumber = orderNumberTV.getText();
                    var orderItemNumber = rderItemNumberTV.getText();
                    var pcDate = plannedCompletionDateTV.getText();
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    winprint = window.open("", "NGIMES", sOption);
                    winprint.document.write("<html>");
                    winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;} @page { margin-top: 14px;}</style>");
                    winprint.document.write("</head>");
                    winprint.document.write("<body>");
                    winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
                    winprint.document.write('<center><h2 style="font-family:Arial;"><u>BMR<u></h2></center>');
                    winprint.document.write("<table ><tr><td><u>Lot Number</u></td><td>:" + lotNumber + "</td></tr>" + "<tr><td>Order Number       </td><td>:" + orderNumber + "</td></tr>" + "<tr><td>Order Item Number       </td><td>:" + orderItemNumber + "</td></tr>" + "<tr><td>Planned Completion Date  </td><td>:" + pcDate + "</td></tr>");
                    // Start Lot History Print //
                    var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot History</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Empolyee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                    for (var windex = 0; windex < lothistoryData.length; windex++) {
                        // mycode Start
                        if (lothistoryData[windex].CreationTime != null && lothistoryData[windex].CreationTime != undefined) {
                            Creation_Time = lothistoryData[windex].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (lothistoryData[windex].Transactions.EquipmentName != null && lothistoryData[windex].Transactions.EquipmentName != undefined) {
                            Equipment_Name = lothistoryData[windex].Transactions.EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (lothistoryData[windex].Transactions.ProductionLine != null && lothistoryData[windex].Transactions.ProductionLine != undefined) {
                            Production_Line = lothistoryData[windex].Transactions.ProductionLine
                        } else {
                            Production_Line = "";
                        }
                        if (lothistoryData[windex].Status != null && lothistoryData[windex].Status != undefined) {
                            StatusData = lothistoryData[windex].Status
                        } else {
                            StatusData = "";
                        }
                        if (lothistoryData[windex].CurrentOperationName != null && lothistoryData[windex].CurrentOperationName != undefined) {
                            Current_OperationName = lothistoryData[windex].CurrentOperationName
                        } else {
                            Current_OperationName = "";
                        }
                        if (lothistoryData[windex].QtyCreated != null && lothistoryData[windex].QtyCreated != undefined) {
                            Qty_Created = lothistoryData[windex].QtyCreated
                        } else {
                            Qty_Created = "";
                        }
                        if (lothistoryData[windex].QtyStarted != null && lothistoryData[windex].QtyStarted != undefined) {
                            Qty_Started = lothistoryData[windex].QtyStarted
                        } else {
                            Qty_Started = "";
                        }
                        if (lothistoryData[windex].QtyCompleted != null && lothistoryData[windex].QtyCompleted != undefined) {
                            Qty_Completed = lothistoryData[windex].QtyCompleted
                        } else {
                            Qty_Completed = "";
                        }
                        if (lothistoryData[windex].ESignature != null && lothistoryData[windex].ESignature != undefined) {
                            E_Signature = lothistoryData[windex].ESignature
                        } else {
                            E_Signature = "";
                        }
                        if (lothistoryData[windex].Transactions.EmployeeId != null && lothistoryData[windex].Transactions.EmployeeId != undefined) {
                            Employee_Id = lothistoryData[windex].Transactions.EmployeeId
                        } else {
                            Employee_Id = "";
                        }
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (E_Signature) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    // WeighingandDispensing Data Print
                    var table6 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>Weighing and dispensing</h4><tr>" + "<tr><th >S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BatchNo</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivingBatchNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlanOrder</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "</tr>";
                    if (weighingData != null) {
                        for (var windex = 0; windex < weighingData.length; windex++) {
                            if (weighingData[windex].PartKey.PartName != null && weighingData[windex].PartKey.PartName != undefined) {
                                Part_Name = weighingData[windex].PartKey.PartName
                            } else {
                                Part_Name = "";
                            }
                            if (weighingData[windex].BatchNo != null && weighingData[windex].BatchNo != undefined) {
                                Batch_No = weighingData[windex].BatchNo
                            } else {
                                Batch_No = "";
                            }
                            if (weighingData[windex].ReceivingBatchNumber != null && weighingData[windex].ReceivingBatchNumber != undefined) {
                                Receiving_BatchNumber = weighingData[windex].ReceivingBatchNumber
                            } else {
                                Receiving_BatchNumber = "";
                            }
                            if (weighingData[windex].PlanOrder != null && weighingData[windex].PlanOrder != undefined) {
                                Plan_Order = weighingData[windex].PlanOrder
                            } else {
                                Plan_Order = "";
                            }
                            if (weighingData[windex].IngredientName != null && weighingData[windex].IngredientName != undefined) {
                                Ingredient_Name = weighingData[windex].IngredientName
                            } else {
                                Ingredient_Name = "";
                            }
                            if (weighingData[windex].RecommendedWeight != null && weighingData[windex].RecommendedWeight != undefined) {
                                Recommended_Weight = weighingData[windex].RecommendedWeight
                            } else {
                                Recommended_Weight = "";
                            }
                            if (weighingData[windex].ActualWeight != null && weighingData[windex].ActualWeight != undefined) {
                                Actual_Weight = weighingData[windex].ActualWeight
                            } else {
                                Actual_Weight = "";
                            }
                            if (weighingData[windex].GrossWeight != null && weighingData[windex].GrossWeight != undefined) {
                                Gross_Weight = weighingData[windex].GrossWeight
                            } else {
                                Gross_Weight = "";
                            }
                            if (weighingData[windex].TareWeight != null && weighingData[windex].TareWeight != undefined) {
                                Tare_Weight = weighingData[windex].TareWeight
                            } else {
                                Tare_Weight = "";
                            }
                            if (weighingData[windex].EquipmentName != null && weighingData[windex].EquipmentName != undefined) {
                                Equipment_Name = weighingData[windex].EquipmentName
                            } else {
                                Equipment_Name = "";
                            }
                            if (weighingData[windex].Status != null && weighingData[windex].Status != undefined) {
                                StatusData = weighingData[windex].Status
                            } else {
                                StatusData = "";
                            }
                            table6 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_No) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ingredient_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 1px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + '</tr>';
                        }
                    }
                    winprint.document.write('</table>');
                    var table5 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Serialization History</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ProcessedAs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "</tr>";
                    for (var windex = 0; windex < SerializedLotData.length; windex++) {
                        if (SerializedLotData[windex].UnitKey.UnitNumber != null && SerializedLotData[windex].UnitKey.UnitNumber != undefined) {
                            Unit_Number = SerializedLotData[windex].UnitKey.UnitNumber
                        } else {
                            Unit_Number = "";
                        }
                        if (SerializedLotData[windex].ProcessedAs != null && SerializedLotData[windex].ProcessedAs != undefined) {
                            Processed_As = SerializedLotData[windex].ProcessedAs
                        } else {
                            Processed_As = "";
                        }
                        if (SerializedLotData[windex].CreationTime != null && SerializedLotData[windex].CreationTime != undefined) {
                            Creation_Time = SerializedLotData[windex].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (SerializedLotData[windex].Transactions.EquipmentName != null && SerializedLotData[windex].Transactions.EquipmentName != undefined) {
                            Equipment_Name = SerializedLotData[windex].Transactions.EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (SerializedLotData[windex].Transactions.ProductionLine != null && SerializedLotData[windex].Transactions.ProductionLine != undefined) {
                            Production_Line = SerializedLotData[windex].Transactions.ProductionLine
                        } else {
                            Production_Line = "";
                        }
                        if (SerializedLotData[windex].Status != null && SerializedLotData[windex].Status != undefined) {
                            StatusData = SerializedLotData[windex].Status
                        } else {
                            StatusData = "";
                        }
                        if (SerializedLotData[windex].CurrentOperationName != null && SerializedLotData[windex].CurrentOperationName != undefined) {
                            Current_OperationName = SerializedLotData[windex].CurrentOperationName
                        } else {
                            Current_OperationName = "";
                        }
                        if (SerializedLotData[windex].QtyCreated != null && SerializedLotData[windex].QtyCreated != undefined) {
                            Qty_Created = SerializedLotData[windex].QtyCreated
                        } else {
                            Qty_Created = "";
                        }
                        if (SerializedLotData[windex].QtyStarted != null && SerializedLotData[windex].QtyStarted != undefined) {
                            Qty_Started = SerializedLotData[windex].QtyStarted
                        } else {
                            Qty_Started = "";
                        }
                        if (SerializedLotData[windex].QtyCompleted != null && SerializedLotData[windex].QtyCompleted != undefined) {
                            Qty_Completed = SerializedLotData[windex].QtyCompleted
                        } else {
                            Qty_Completed = "";
                        }
                        if (SerializedLotData[windex].Transactions.EmployeeId != null && SerializedLotData[windex].Transactions.EmployeeId != undefined) {
                            Employee_Id = SerializedLotData[windex].Transactions.EmployeeId
                        } else {
                            Employee_Id = "";
                        }
                        table5 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Unit_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Processed_As) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    // Start Lot Split Print //
                    var table2 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Split</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildLotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildSequence</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitLevel</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedWithParent</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Ancestor</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitAtOperation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedAtOperation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EqualSplit</th>" + "</tr>";
                    for (var windex = 0; windex < lotsplitPrint.length; windex++) {
                        // mycode Start
                        if (lotsplitPrint[windex].UnitKey.UnitNumber != null && lotsplitPrint[windex].UnitKey.UnitNumber != undefined) {
                            Unit_Number = lotsplitPrint[windex].UnitKey.UnitNumber
                        } else {
                            Unit_Number = "";
                        }
                        if (lotsplitPrint[windex].ChildLotNumber != null && lotsplitPrint[windex].ChildLotNumber != undefined) {
                            Child_LotNumber = lotsplitPrint[windex].ChildLotNumber
                        } else {
                            Child_LotNumber = "";
                        }
                        if (lotsplitPrint[windex].ChildSequence != null && lotsplitPrint[windex].ChildSequence != undefined) {
                            Child_Sequence = lotsplitPrint[windex].ChildSequence
                        } else {
                            Child_Sequence = "";
                        }
                        if (lotsplitPrint[windex].SplitLevel != null && lotsplitPrint[windex].SplitLevel != undefined) {
                            Split_Level = lotsplitPrint[windex].SplitLevel
                        } else {
                            Split_Level = "";
                        }
                        if (lotsplitPrint[windex].MergedWithParent != null && lotsplitPrint[windex].MergedWithParent != undefined) {
                            Merged_WithParent = lotsplitPrint[windex].MergedWithParent
                        } else {
                            Merged_WithParent = "";
                        }
                        if (lotsplitPrint[windex].LotQuantity != null && lotsplitPrint[windex].LotQuantity != undefined) {
                            Lot_Quantity = lotsplitPrint[windex].LotQuantity
                        } else {
                            Lot_Quantity = "";
                        }
                        if (lotsplitPrint[windex].Ancestor != null && lotsplitPrint[windex].Ancestor != undefined) {
                            AncestorData = lotsplitPrint[windex].Ancestor
                        } else {
                            AncestorData = "";
                        }
                        if (lotsplitPrint[windex].SplitAtOperation != null && lotsplitPrint[windex].SplitAtOperation != undefined) {
                            SplitAt_Operation = lotsplitPrint[windex].SplitAtOperation
                        } else {
                            SplitAt_Operation = "";
                        }
                        if (lotsplitPrint[windex].MergedAtOperation != null && lotsplitPrint[windex].MergedAtOperation != undefined) {
                            MergedAt_Operation = lotsplitPrint[windex].MergedAtOperation
                        } else {
                            MergedAt_Operation = "";
                        }
                        if (lotsplitPrint[windex].EqualSplit != null && lotsplitPrint[windex].EqualSplit != undefined) {
                            Equal_Split = lotsplitPrint[windex].EqualSplit
                        } else {
                            Equal_Split = "";
                        }
                        table2 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Unit_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Child_LotNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Child_Sequence) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Split_Level) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Merged_WithParent) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Lot_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (AncestorData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (SplitAt_Operation) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MergedAt_Operation) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equal_Split) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    // Start Lot Loss/Gain Print //
                    var table3 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Loss/Gain</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperationName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UserName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ContextKey</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Loss</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gain</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReasonCodeName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AdjustmentDate</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CurrentQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OriginalQuantity</th>" + "</tr>";
                    for (var windex = 0; windex < lotlgData.length; windex++) {
                        if (lotlgData[windex].OperationName != null && lotlgData[windex].OperationName != undefined) {
                            Operation_Name = lotlgData[windex].OperationName
                        } else {
                            Operation_Name = "";
                        }
                        if (lotlgData[windex].UserName != null && lotlgData[windex].UserName != undefined) {
                            User_Name = lotlgData[windex].UserName
                        } else {
                            User_Name = "";
                        }
                        if (lotlgData[windex].ContextKey.ContextId != null && lotlgData[windex].ContextKey.ContextId != undefined) {
                            Context_Id = lotlgData[windex].ContextKey.ContextId
                        } else {
                            Context_Id = "";
                        }
                        if (lotlgData[windex].Loss != null && lotlgData[windex].Loss != undefined) {
                            LossData = lotlgData[windex].Loss
                        } else {
                            LossData = "";
                        }
                        if (lotlgData[windex].Gain != null && lotlgData[windex].Gain != undefined) {
                            GainData = lotlgData[windex].Gain
                        } else {
                            GainData = "";
                        }
                        if (lotlgData[windex].ReasonCodeName != null && lotlgData[windex].ReasonCodeName != undefined) {
                            ReasonCode_Name = lotlgData[windex].ReasonCodeName
                        } else {
                            ReasonCode_Name = "";
                        }
                        if (lotlgData[windex].AdjustmentDate != null && lotlgData[windex].AdjustmentDate != undefined) {
                            Adjustment_Date = lotlgData[windex].AdjustmentDate
                        } else {
                            Adjustment_Date = "";
                        }
                        if (lotlgData[windex].CurrentQuantity != null && lotlgData[windex].CurrentQuantity != undefined) {
                            Current_Quantity = lotlgData[windex].CurrentQuantity
                        } else {
                            Current_Quantity = "";
                        }
                        if (lotlgData[windex].OriginalQuantity != null && lotlgData[windex].OriginalQuantity != undefined) {
                            Original_Quantity = lotlgData[windex].OriginalQuantity
                        } else {
                            Original_Quantity = "";
                        }
                        table3 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (lotlgData[windex].LotNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Operation_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (User_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Context_Id) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (LossData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (GainData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ReasonCode_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Adjustment_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Original_Quantity) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    // Start Unit History Table Print //
                    var table4 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >";
                    for (var childlotIndex = 0; childlotIndex < lotsplitData.length; childlotIndex++) {
                        table4 += "<p>" + lotsplitData[childlotIndex].ChildLotNumber + "/ChildLotHistory</p>";
                        table4 += "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                        for (var lotindex = 0; lotindex < lotAllObject.length; lotindex++) {
                            var row = lotAllObject[lotindex].Rows;
                            for (var uindex = 0; uindex < row.length; uindex++) {
                                if (lotsplitData[childlotIndex].ChildLotNumber == row[uindex].UnitKey.UnitNumber) {
                                    for (var uindex = 0; uindex < row.length; uindex++) {
                                        if (row[uindex].Status != null && row[uindex].Status != undefined) {
                                            StatusValue = row[uindex].Status
                                        } else {
                                            StatusValue = "";
                                        }
                                        if (row[uindex].CreationTime != null && row[uindex].CreationTime != undefined) {
                                            Creation_Time = row[uindex].CreationTime
                                        } else {
                                            Creation_Time = "";
                                        }
                                        if (row[uindex].Transactions.EquipmentName != null && row[uindex].Transactions.EquipmentName != undefined) {
                                            Equipment_Name = row[uindex].Transactions.EquipmentName
                                        } else {
                                            Equipment_Name = "";
                                        }
                                        if (row[uindex].Transactions.ProductionLine != null && row[uindex].Transactions.ProductionLine != undefined) {
                                            Production_Line = row[uindex].Transactions.ProductionLine
                                        } else {
                                            Production_Line = "";
                                        }
                                        if (row[uindex].CurrentOperationName != null && row[uindex].CurrentOperationName != undefined) {
                                            Current_OperationName = row[uindex].CurrentOperationName
                                        } else {
                                            Current_OperationName = "";
                                        }
                                        if (row[uindex].QtyCreated != null && row[uindex].QtyCreated != undefined) {
                                            Qty_Created = row[uindex].QtyCreated
                                        } else {
                                            Qty_Created = "";
                                        }
                                        if (row[uindex].QtyStarted != null && row[uindex].QtyStarted != undefined) {
                                            Qty_Started = row[uindex].QtyStarted
                                        } else {
                                            Qty_Started = "";
                                        }
                                        if (row[uindex].QtyCompleted != null && row[uindex].QtyCompleted != undefined) {
                                            Qty_Completed = row[uindex].QtyCompleted
                                        } else {
                                            Qty_Completed = "";
                                        }
                                        if (row[uindex].Transactions.EmployeeId != null && row[uindex].Transactions.EmployeeId != undefined) {
                                            Employee_Id = row[uindex].Transactions.EmployeeId
                                        } else {
                                            Employee_Id = "";
                                        }
                                        if (row[uindex].ESignature != null && row[uindex].ESignature != undefined) {
                                            E_Signature = row[uindex].ESignature
                                        } else {
                                            E_Signature = "";
                                        }
                                        table4 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (uindex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusValue) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (E_Signature) + '</td>' + "</tr>";
                                    }
                                    table4 += "</table>";
                                }
                            }
                        }
                    }
                    winprint.document.write('</table>');
                    winprint.document.write(table1 + table6 + table5 + table2 + table3 + table4);
                    winprint.document.write('</body></html>');
                    winprint.window.stop();
                }
            }
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (validate()) {
                    updatePDFQuery('reset');
                    updatePDFQuery('update');
                    var pdfData = 'BMR';
                    var dbdet = schemaPackName;
                    var dsdet = schemaPackName;
                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                    aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                    aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                    aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                    aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                    console.log('2 after pdfConnection', aUrl1);
                    window.open(aUrl1);
                }
            }
        });

        function validate() {
            if (unitNumberTF.getValue() == null || unitNumberTF.getValue() == undefined || unitNumberTF.getValue() == '') {
                mbox("ERROR", "Lot Number", "Please Enter the Lot Number");
                return false;
            }
            return true;
        }
        layout.createRow(unitNumberLabel, unitNumberTF, unitNumberBtn, "", lothistoryButton, pdfButton);
        layout.createRow(orderNumberTVLabel, orderNumberTV, rderItemNumberTVLabel, rderItemNumberTV, plannedCompletionDateTVLabel, plannedCompletionDateTV);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        layout.createRow(serverResponseMLC);
        var unitNumberCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitNumberCellMLC.setColSpan(10);
        unitNumberCellMLC.addContent(createPanelAndAddObject("Lot History", unitTable));
        layout.createRow(unitNumberCellMLC);
        var weighingCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        weighingCellMLC.setColSpan(10);
        weighingCellMLC.addContent(createPanelAndAddObject("Weighing History", MaterialIssuedTable));
        layout.createRow(weighingCellMLC);
        var serilizationCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serilizationCellMLC.setColSpan(10);
        serilizationCellMLC.addContent(createPanelAndAddObject("Lot Serialization History", lotSerilizationStatusTable));
        layout.createRow(serilizationCellMLC);
        var lotSplitCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        lotSplitCellMLC.setColSpan(10);
        lotSplitCellMLC.addContent(createPanelAndAddObject("Lot Split", lotSplitTable));
        layout.createRow(lotSplitCellMLC);
        var lossGainCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        lossGainCellMLC.setColSpan(10);
        lossGainCellMLC.addContent(createPanelAndAddObject("Lot Loss/Gain", lossGainTable));
        layout.createRow(lossGainCellMLC);
        return layout;
    }
});