sap.ui.jsview("com.atachi.base.shopfloor.Lot_History", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Lot_History";
    },
    createContent: function(oController) {
        var lotSplittedCols 	= null;
        var lossGainCols 		= null;
        var unitHistoryCols 	= null;
        var lothistoryPrint 	= null;
        var serializedLotPrint 	= null;
        var lotlgPrint 			= null;
        var lotsplitPrint 		= null;
        var serializedLotCols 	= null;
        var lotAllObject = [];
        unitHistoryCols = {
            "cols": [{
                "ColumnName"		: "Creation Time",
                "BindingAttribute"	: "CreationTime",
                "width"				: "170px"
            }, {
                "ColumnName"		: "Equipment Name",
                "BindingAttribute"	: "Transactions/EquipmentName",
                "width"				: "150px"
            }, {
                "ColumnName"		: "Production Line",
                "BindingAttribute"	: "Transactions/ProductionLine",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Unit Status",
                "BindingAttribute"	: "Status",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Operation Name",
                "BindingAttribute"	: "CurrentOperationName",
                "width"				: "130px"
            }, {
                "ColumnName"		: "QtyCreated",
                "BindingAttribute"	: "QtyCreated",
                "width"				: "75px"
            }, {
                "ColumnName"		: "QtyStarted",
                "BindingAttribute"	: "QtyStarted",
                "width"				: "75px"
            }, {
                "ColumnName"		: "QtyCompleted",
                "BindingAttribute"	: "QtyCompleted",
                "width"				: "75px"
            }, {
                "ColumnName"		: "Employee Name",
                "BindingAttribute"	: "Transactions/EmployeeId",
                "width"				: "130px"
            }, {
                "ColumnName"		: "ESignature By",
                "BindingAttribute"	: "ESignature",
                "width"				: "100px"
            }, ]
        };
        serializedLotCols = {
            "cols": [{
                "ColumnName"		: "LotNumber",
                "BindingAttribute"	: "UnitKey/UnitNumber",
                "width"				: "130px"
            }, {
                "ColumnName"		: "ProcessedAs",
                "BindingAttribute"	: "ProcessedAs",
                "width"				: "130px"
            }, {
                "ColumnName"		: "Creation Time",
                "BindingAttribute"	: "CreationTime",
                "width"				: "150px"
            }, {
                "ColumnName"		: "Equipment Name",
                "BindingAttribute"	: "Transactions/EquipmentName",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Production Line",
                "BindingAttribute"	: "Transactions/ProductionLine",
                "width"				: "130px"
            }, {
                "ColumnName"		: "Unit Status",
                "BindingAttribute"	: "Status",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Operation Name",
                "BindingAttribute"	: "CurrentOperationName",
                "width"				: "130px"
            }, {
                "ColumnName"		: "QtyCreated",
                "BindingAttribute"	: "QtyCreated",
                "width"				: "75px"
            }, {
                "ColumnName"		: "QtyStarted",
                "BindingAttribute"	: "QtyStarted",
                "width"				: "75px"
            }, {
                "ColumnName"		: "QtyCompleted",
                "BindingAttribute"	: "QtyCompleted",
                "width"				: "75px"
            }, {
                "ColumnName"		: "Employee Name",
                "BindingAttribute"	: "Transactions/EmployeeId",
                "width"				: "130px"
            }]
        };
        lotSplittedCols = {
            "cols": [{
                "ColumnName"		: "LotNumber",
                "BindingAttribute"	: "UnitKey/UnitNumber",
                "width"				: "130px"
            }, {
                "ColumnName"		: "ChildLotNumber",
                "BindingAttribute"	: "ChildLotNumber",
                "width"				: "140px"
            }, {
                "ColumnName"		: "ChildSequence",
                "BindingAttribute"	: "ChildSequence",
                "width"				: "100px"
            }, {
                "ColumnName"		: "SplitLevel",
                "BindingAttribute"	: "SplitLevel",
                "width"				: "100px"
            }, {
                "ColumnName"		: "MergedWithParent",
                "BindingAttribute"	: "MergedWithParent",
                "width"				: "130px"
            }, {
                "ColumnName"		: "LotQuantity",
                "BindingAttribute"	: "LotQuantity",
                "width"				: "100px"
            }, {
                "ColumnName"		: "Ancestor",
                "BindingAttribute"	: "Ancestor",
                "width"				: "100px"
            }, {
                "ColumnName"		: "SplitAtOperation",
                "BindingAttribute"	: "SplitAtOperation",
                "width"				: "130px"
            }, {
                "ColumnName"		: "MergedAtOperation",
                "BindingAttribute"	: "MergedAtOperation",
                "width"				: "130px"
            }, {
                "ColumnName"		: "EqualSplit",
                "BindingAttribute"	: "EqualSplit",
                "width"				: "100px"	
            }, ]
        };
        lossGainCols = {
            "cols": [{
                "ColumnName"		: "LotNumber",
                "BindingAttribute"	: "LotNumber",
                "width"				: "130px"
            }, {
                "ColumnName"		: "OperationName",
                "BindingAttribute"	: "OperationName",
                "width"				: "140px"
            }, {
                "ColumnName"		: "UserName",
                "BindingAttribute"	: "UserName",
                "width"				: "100px"
            }, {
                "ColumnName"		: "ContextKey",
                "BindingAttribute"	: "ContextKey/ContextId",
                "width"				: "75px"
            }, {
                "ColumnName"		: "Loss",
                "BindingAttribute"	: "Loss",
                "width"				: "50px"
            }, {
                "ColumnName"		: "Gain",
                "BindingAttribute"	: "Gain",
                "width"				: "50px"
            }, {
                "ColumnName"		: "ReasonCodeName",
                "BindingAttribute"	: "ReasonCodeName",
                "width"				: "130px"
            }, {
                "ColumnName"		: "AdjustmentDate",
                "BindingAttribute"	: "AdjustmentDate",
                "width"				: "130px"
            }, {
                "ColumnName"		: "CurrentQuantity",
                "BindingAttribute"	: "CurrentQuantity",
                "width"				: "130px"
            }, {
                "ColumnName"		: "OriginalQuantity",
                "BindingAttribute"	: "OriginalQuantity",
                "width"				: "130px"
            }, ]
        }
        var getContent = [];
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
        var plannedCompletionDateTV = new sap.ui.commons.TextView(); 
        var plannedCompletionDateTVLabel = new sap.ui.commons.Label({
            text: "Planned Completion Date :"
        });
        var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/UnitKey/OrderItemObj/OrderItemNumber");
        var rderItemNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Item Number :"
        });
        
        //unitNumberTF.attachChange(function(){unitNumberBtn.setEnabled(true);});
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
        
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (validate()) {
                    updatePDFQuery('reset');
                    updatePDFQuery('update');
                    var pdfData = 'Lot History Report';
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
            if (unitNumberTF.getValue() == null || unitNumberTF.getValue() == undefined || unitNumberTF.getValue() == '') {
                mbox("ERROR", "Lot Number", "Please Enter the Lot Number");
                return false;
            }
            return true;
        }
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
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                success		: function(unitDatavalue) {
                    unitNumberBtn.setEnabled(true);
                    lothistoryPrint = unitDatavalue;
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        historyModel.setData(unitDatavalue[0]);
                        sap.ui.getCore().setModel(historyModel, "unitModelValue");
                        lothistoryButton.setEnabled(true);
                        pdfButton.setEnabled(true);
                    } else {
                        ServerResponse.setText("Invalid Lot Number.");
                        lothistoryButton.setEnabled(false);
                        pdfButton.setEnabled(false);
                        unitTable.unbindRows();
                        lotSerilizationStatusTable.unbindRows();
                        lotSplitTable.unbindRows();
                        lossGainTable.unbindRows();
                    }
                    var unitHistoryModel = new sap.ui.model.json.JSONModel();
                    console.log("unitDatavalue", unitDatavalue);
                    plannedCompletionDateTV.setText(unitDatavalue[0].UnitKey.OrderItemObj.OrderKey.PlannedCompletionDate.split("T")[0]);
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
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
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
            lotSplit.cdsName    = cdsName;
            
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
                            console.log('unitNumber for childlots-->' + unitNumber);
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
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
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
            serializedData.cdsName    = cdsName;
            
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
                    lotSerilizationStatusTable.bindAggregation("columns", "/serializedLotCols/cols", function(sId, oContext) {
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
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            var lotGain = {};
            lotGain.EntityName = "LotLossGain";
            lotGain.Condition = [{
                ColumnName: "LotNumber",
                Value: getContent
            }];
            //lotGain.Condition   = {LotNumber: removeContent};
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
            lotGain.cdsName    = cdsName
            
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
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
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
            viewData.cdsName    = cdsName;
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
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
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
                viewData.FormName = 'Lot History Report';
                viewData.QueryName = 'Lot History_Query';
                viewData.Operation = oper;
                viewData.paramVar = param;
                // start
                var problemUrl = '/'+schemaPackName+'/xsds/shopfloor/PDFQueryUpdate.xsjs?';
              
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
                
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
                    lothistoryData = lothistoryPrint;
                    lotsplitData = lotsplitPrint;
                    lotlgData = lotlgPrint;
                    SerializedLotData = serializedLotPrint;
                    var lotNumber = unitNumberTF.getValue();
                    var orderNumber = orderNumberTV.getText();
                    var orderItemNumber = rderItemNumberTV.getText();
                    var pcDate = plannedCompletionDateTV.getText();
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    winprint = window.open("", "NGIMES", sOption);
                    winprint.document.write("<html>");
                    winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
                    winprint.document.write("</head>");
                    winprint.document.write("<body>");
                    winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
                    winprint.document.write('<center><h2 style="font-family:Arial;">Lot History Report</h2></center>');
                    winprint.document.write("<table ><tr><td>Lot Number       </td><td>:" + lotNumber + "</td></tr>" + "<tr><td>Order Number       </td><td>:" + orderNumber + "</td></tr>" + "<tr><td>Order Item Number       </td><td>:" + orderItemNumber + "</td></tr>" + "<tr><td>Planned Completion Date  </td><td>:" + pcDate + "</td></tr>");
                    //Start  Lot History Print  //
                    var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot History</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                    if (lothistoryData != null && lothistoryData != undefined) {
                        lothistory = lothistoryData
                    } else {
                        lothistory = "";
                    }
                    for (var windex = 0; windex < lothistory.length; windex++) {
                        //mycode start
                        if (lothistory[windex].QtyCreated != null && lothistory[windex].QtyCreated != undefined) {
                            Qty_Created = lothistory[windex].QtyCreated
                        } else {
                            Qty_Created = "";
                        }
                        if (lothistory[windex].QtyStarted != null && lothistory[windex].QtyStarted != undefined) {
                            Qty_Started = lothistory[windex].QtyStarted
                        } else {
                            Qty_Started = "";
                        }
                        if (lothistory[windex].QtyCompleted != null && lothistory[windex].QtyCompleted != undefined) {
                            Qty_Completed = lothistory[windex].QtyCompleted
                        } else {
                            Qty_Completed = "";
                        }
                        if (lothistory[windex].Transactions.EmployeeId != null && lothistory[windex].Transactions.EmployeeId != undefined) {
                            Employee_Id = lothistory[windex].Transactions.EmployeeId
                        } else {
                            Employee_Id = "";
                        }
                        if (lothistory[windex].ESignature != null && lothistory[windex].ESignature != undefined) {
                            E_Signature = lothistory[windex].ESignature
                        } else {
                            E_Signature = "";
                        }
                        if (lothistory[windex].CreationTime != null && lothistory[windex].CreationTime != undefined) {
                            Creation_Time = lothistory[windex].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (lothistory[windex].Transactions.EquipmentName != null && lothistory[windex].Transactions.EquipmentName != undefined) {
                            Equipment_Name = lothistory[windex].Transactions.EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (lothistory[windex].Transactions.ProductionLine != null && lothistory[windex].Transactions.ProductionLine != undefined) {
                            Production_Line = lothistory[windex].Transactions.ProductionLine
                        } else {
                            Production_Line = "";
                        }
                        if (lothistory[windex].CurrentOperationName != null && lothistory[windex].CurrentOperationName != undefined) {
                            Current_OperationName = lothistory[windex].CurrentOperationName
                        } else {
                            Current_OperationName = "";
                        }
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (lothistory[windex].Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Created) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Started) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Qty_Completed) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (E_Signature) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //Start Serialized Lot History Print  //
                    var table5 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Serialization History</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ProcessedAs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
                        "</tr>";
                    if (SerializedLotData != null && SerializedLotData != undefined) {
                        SerializedLotValue = SerializedLotData
                    } else {
                        SerializedLotValue = "";
                    }
                    for (var windex = 0; windex < SerializedLotValue.length; windex++) {
                    	
                        if (SerializedLotValue[windex].QtyCreated != null && SerializedLotValue[windex].QtyCreated != undefined) {
                            QtyCreated_Data = SerializedLotValue[windex].QtyCreated
                        } else {
                            QtyCreated_Data = "";
                        }
                        if (SerializedLotValue[windex].QtyStarted != null && SerializedLotValue[windex].QtyStarted != undefined) {
                            QtyStarted_Data = SerializedLotValue[windex].QtyStarted
                        } else {
                            QtyStarted_Data = "";
                        }
                        if (SerializedLotValue[windex].QtyCompleted != null && SerializedLotValue[windex].QtyCompleted != undefined) {
                            QtyCompleted_Data = SerializedLotValue[windex].QtyCompleted
                        } else {
                            QtyCompleted_Data = "";
                        }
                        if (SerializedLotValue[windex].Transactions.EmployeeId != null && SerializedLotValue[windex].Transactions.EmployeeId != undefined) {
                            EmployeeId_Data = SerializedLotValue[windex].Transactions.EmployeeId
                        } else {
                            EmployeeId_Data = "";
                        }
                        if (SerializedLotValue[windex].UnitKey.UnitNumber != null && SerializedLotValue[windex].UnitKey.UnitNumber != undefined) {
                            Unit_Number = SerializedLotValue[windex].UnitKey.UnitNumber
                        } else {
                            Unit_Number = "";
                        }
                        if (SerializedLotValue[windex].ProcessedAs != null && SerializedLotValue[windex].ProcessedAs != undefined) {
                            Processed_As = SerializedLotValue[windex].ProcessedAs
                        } else {
                            Processed_As = "";
                        }
                        if (SerializedLotValue[windex].CreationTime != null && SerializedLotValue[windex].CreationTime != undefined) {
                            Creation_Time = SerializedLotValue[windex].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (SerializedLotValue[windex].Transactions.EquipmentName != null && SerializedLotValue[windex].Transactions.EquipmentName != undefined) {
                            Equipment_Name = SerializedLotValue[windex].Transactions.EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (SerializedLotValue[windex].Transactions.ProductionLine != null && SerializedLotValue[windex].Transactions.ProductionLine != undefined) {
                            Production_Line = SerializedLotValue[windex].Transactions.ProductionLine
                        } else {
                            Production_Line = "";
                        }
                        if (SerializedLotValue[windex].Status != null && SerializedLotValue[windex].Status != undefined) {
                            StatusData = SerializedLotValue[windex].Status
                        } else {
                            StatusData = "";
                        }
                        if (SerializedLotValue[windex].CurrentOperationName != null && SerializedLotValue[windex].CurrentOperationName != undefined) {
                            CurrentOperation_Name = SerializedLotValue[windex].CurrentOperationName
                        } else {
                            CurrentOperation_Name = "";
                        }
                        table5 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Unit_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Processed_As) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CurrentOperation_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCreated_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyStarted_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCompleted_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EmployeeId_Data) + '</td>' +
                            '</tr>';
                    }
                    winprint.document.write('</table>');
                    //Start  Lot Split Print //
                    var table2 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Split</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildLotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildSequence</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitLevel</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedWithParent</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Ancestor</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitAtOperation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedAtOperation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EqualSplit</th>" + "</tr>";
                    if (lotsplitPrint != null && lotsplitPrint != undefined) {
                        lotsplitPrinted = lotsplitPrint
                    } else {
                        lotsplitPrinted = "";
                    }
                    for (var windex = 0; windex < lotsplitPrinted.length; windex++) {
                        if (lotsplitPrinted[windex].MergedWithParent != null && lotsplitPrinted[windex].MergedWithParent != undefined) {
                            MergedWith_Parent = lotsplitPrinted[windex].MergedWithParent
                        } else {
                            MergedWith_Parent = "";
                        }
                        if (lotsplitPrinted[windex].LotQuantity != null && lotsplitPrinted[windex].LotQuantity != undefined) {
                            Lot_Quantity_Data = lotsplitPrinted[windex].LotQuantity
                        } else {
                            Lot_Quantity_Data = "";
                        }
                        if (lotsplitPrinted[windex].Ancestor != null && lotsplitPrinted[windex].Ancestor != undefined) {
                            Ancestor_Data = lotsplitPrinted[windex].Ancestor
                        } else {
                            Ancestor_Data = "";
                        }
                        if (lotsplitPrinted[windex].SplitAtOperation != null && lotsplitPrinted[windex].SplitAtOperation != undefined) {
                            SplitAt_Operation = lotsplitPrinted[windex].SplitAtOperation
                        } else {
                            SplitAt_Operation = "";
                        }
                        if (lotsplitPrinted[windex].MergedAtOperation != null && lotsplitPrinted[windex].MergedAtOperation != undefined) {
                            MergedAt_Operation = lotsplitPrinted[windex].MergedAtOperation
                        } else {
                            MergedAt_Operation = "";
                        }
                        if (lotsplitPrinted[windex].EqualSplit != null && lotsplitPrinted[windex].EqualSplit != undefined) {
                            Equal_Split = lotsplitPrinted[windex].EqualSplit
                        } else {
                            Equal_Split = "";
                        }
                        if (lotsplitPrinted[windex].UnitKey.UnitNumber != null && lotsplitPrinted[windex].UnitKey.UnitNumber != undefined) {
                            Unit_Number = lotsplitPrinted[windex].UnitKey.UnitNumber
                        } else {
                            Unit_Number = "";
                        }
                        if (lotsplitPrinted[windex].ChildLotNumber != null && lotsplitPrinted[windex].ChildLotNumber != undefined) {
                            ChildLot_Number = lotsplitPrinted[windex].ChildLotNumber
                        } else {
                            ChildLot_Number = "";
                        }
                        if (lotsplitPrinted[windex].ChildSequence != null && lotsplitPrinted[windex].ChildSequence != undefined) {
                            Child_Sequence = lotsplitPrinted[windex].ChildSequence
                        } else {
                            Child_Sequence = "";
                        }
                        if (lotsplitPrinted[windex].SplitLevel != null && lotsplitPrinted[windex].SplitLevel != undefined) {
                            Split_Level = lotsplitPrinted[windex].SplitLevel
                        } else {
                            Split_Level = "";
                        }
                        table2 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Unit_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ChildLot_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Child_Sequence) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Split_Level) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MergedWith_Parent) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Lot_Quantity_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ancestor_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (SplitAt_Operation) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MergedAt_Operation) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equal_Split) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //Start  Lot Loss/Gain Print //
                    var table3 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Lot Loss/Gain</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperationName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UserName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ContextKey</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Loss</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gain</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReasonCodeName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AdjustmentDate</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CurrentQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OriginalQuantity</th>" + "</tr>";
                    if (lotlgData != null && lotlgData != undefined) {
                        lotlgDataValue = lotlgData
                    } else {
                        lotlgDataValue = "";
                    }
                    for (var windex = 0; windex < lotlgDataValue.length; windex++) {
                    	
                        if (lotlgDataValue[windex].UserName != null && lotlgDataValue[windex].UserName != undefined) {
                            User_Name = lotlgDataValue[windex].UserName
                        } else {
                            User_Name = "";
                        }
                        if (lotlgDataValue[windex].ContextKey.ContextId != null && lotlgDataValue[windex].ContextKey.ContextId != undefined) {
                            ContextIdData = lotlgDataValue[windex].ContextKey.ContextId
                        } else {
                            ContextIdData = "";
                        }
                        if (lotlgDataValue[windex].Loss != null && lotlgDataValue[windex].Loss != undefined) {
                            LossData = lotlgDataValue[windex].Loss
                        } else {
                            LossData = "";
                        }
                        if (lotlgDataValue[windex].Gain != null && lotlgDataValue[windex].Gain != undefined) {
                            GainData = lotlgDataValue[windex].Gain
                        } else {
                            GainData = "";
                        }
                        if (lotlgDataValue[windex].ReasonCodeName != null && lotlgDataValue[windex].ReasonCodeName != undefined) {
                            ReasonCode = lotlgDataValue[windex].ReasonCodeName
                        } else {
                            ReasonCode = "";
                        }
                        if (lotlgDataValue[windex].AdjustmentDate != null && lotlgDataValue[windex].AdjustmentDate != undefined) {
                            Adjustment_Date = lotlgDataValue[windex].AdjustmentDate
                        } else {
                            Adjustment_Date = "";
                        }
                        if (lotlgDataValue[windex].CurrentQuantity != null && lotlgDataValue[windex].CurrentQuantity != undefined) {
                            Current_Quantity = lotlgDataValue[windex].CurrentQuantity
                        } else {
                            Current_Quantity = "";
                        }
                        if (lotlgDataValue[windex].OriginalQuantity != null && lotlgDataValue[windex].OriginalQuantity != undefined) {
                            Original_Quantity = lotlgDataValue[windex].OriginalQuantity
                        } else {
                            Original_Quantity = "";
                        }
                        if (lotlgDataValue[windex].OperationName != null && lotlgDataValue[windex].OperationName != undefined) {
                            Operation_Name = lotlgDataValue[windex].OperationName
                        } else {
                            Operation_Name = "";
                        }
                        table3 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (lotlgDataValue[windex].LotNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Operation_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (User_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ContextIdData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (LossData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (GainData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ReasonCode) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Adjustment_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Original_Quantity) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //Start  Unit History Table Print  // 
                    var table4 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >";
                    if (lotsplitData != null && lotsplitData != undefined) {
                        lotsplitDatas = lotsplitData
                    } else {
                        lotsplitDatas = "";
                    }
                    for (var childlotIndex = 0; childlotIndex < lotsplitDatas.length; childlotIndex++) {
                        table4 += "<p>" + lotsplitDatas[childlotIndex].ChildLotNumber + "/ChildLotHistory</p>";
                        table4 += "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                        for (var lotindex = 0; lotindex < lotAllObject.length; lotindex++) {
                            var row = lotAllObject[lotindex].Rows;
                            for (var uindex = 0; uindex < row.length; uindex++) {
                                if (lotsplitDatas[childlotIndex].ChildLotNumber == row[uindex].UnitKey.UnitNumber) {
                                    for (var uindex = 0; uindex < row.length; uindex++) {
                                        if (row[uindex].Status != null && row[uindex].Status != undefined) {
                                            StatusData = row[uindex].Status
                                        } else {
                                            StatusData = "";
                                        }
                                        if (row[uindex].Transactions.EquipmentName != null && row[uindex].Transactions.EquipmentName != undefined) {
                                            EquipmentNameData = row[uindex].Transactions.EquipmentName
                                        } else {
                                            EquipmentNameData = "";
                                        }
                                        if (row[uindex].Transactions.ProductionLine != null && row[uindex].Transactions.ProductionLine != undefined) {
                                            ProductionLineData = row[uindex].Transactions.ProductionLine
                                        } else {
                                            ProductionLineData = "";
                                        }
                                        if (row[uindex].CurrentOperationName != null && row[uindex].CurrentOperationName != undefined) {
                                            Current_OperationName = row[uindex].CurrentOperationName
                                        } else {
                                            Current_OperationName = "";
                                        }
                                        if (row[uindex].QtyCreated != null && row[uindex].QtyCreated != undefined) {
                                            QtyCreatedData = row[uindex].QtyCreated
                                        } else {
                                            QtyCreatedData = "";
                                        }
                                        if (row[uindex].QtyStarted != null && row[uindex].QtyStarted != undefined) {
                                            QtyStartedData = row[uindex].QtyStarted
                                        } else {
                                            QtyStartedData = "";
                                        }
                                        if (row[uindex].QtyCompleted != null && row[uindex].QtyCompleted != undefined) {
                                            QtyCompletedData = row[uindex].QtyCompleted
                                        } else {
                                            QtyCompletedData = "";
                                        }
                                        if (row[uindex].Transactions.EmployeeId != null && row[uindex].Transactions.EmployeeId != undefined) {
                                            EmployeeIdData = row[uindex].Transactions.EmployeeId
                                        } else {
                                            EmployeeIdData = "";
                                        }
                                        if (row[uindex].ESignature != null && row[uindex].ESignature != undefined) {
                                            ESignatureData = row[uindex].ESignature
                                        } else {
                                            ESignatureData = "";
                                        }
                                        table4 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (uindex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (row[uindex].CreationTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentNameData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ProductionLineData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCreatedData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyStartedData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCompletedData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EmployeeIdData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ESignatureData) + '</td>' + "</tr>";
                                    }
                                    table4 += "</table>";
                                }
                            }
                        }
                    }
                    winprint.document.write('</table>');
                    winprint.document.write(table1 + table5 + table2 + table3 + table4);
                    winprint.document.write('</body></html>');
                    winprint.window.stop();
                }
            }
        });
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