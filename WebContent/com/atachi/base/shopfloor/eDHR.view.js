sap.ui.jsview("com.atachi.base.shopfloor.eDHR", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.eDHR";
    },
    createContent: function(oController) {
        var historyPrint = null;
        var dcsPrint = null;
        var consumptionPrint = null;
        var commentsPrint = null;
        var defectsPrint = null;
        var scrapLogPrint = null;
        var holdReleasePrint = null;
        var DeviationLogPrint = null;
        var checkTable1 = null;
        var table2 = null;
        var dcscolumn = {};
        var dcsAllObject = [];
        var checkListAllObject = [];
        var unitKey = 0;
        var historyModel = new sap.ui.model.json.JSONModel();
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var layoutDCS = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
        });
        var layoutCheckList = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
        });
        var unitHistoryTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var consumptionTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var commentsTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var defectsTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var scrapTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var holdReleaseTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var DeviationTable = new sap.ui.table.DataTable({
            width: '1060px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        DeviationTable.setVisibleRowCount(18);
        var unitKey = null;
        var unitNumberTF = new sap.ui.commons.TextField().bindProperty("value", "eDHRModel>/UnitNumber");;
        var unitNumberTFLabel = new sap.ui.commons.Label({
            text: "Unit Number :"
        });
        // this function is use to search unit history.
        var searchHistoryButton = new sap.ui.commons.Button({
            text: "Search eDHR",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                //Initialize the data
                dcsAllObject = [];
                checkListAllObject = [];
                var unitHistoryCols = {
                    "cols": [{
                        "ColumnName": "Creation Time",
                        "BindingAttribute": "CreationTime"
                    }, {
                        "ColumnName": "Equipment Name",
                        "BindingAttribute": "Transactions/EquipmentName"
                    }, {
                        "ColumnName": "Production Line",
                        "BindingAttribute": "Transactions/ProductionLine"
                    }, {
                        "ColumnName": "Unit Status",
                        "BindingAttribute": "Status"
                    }, {
                        "ColumnName": "Operation Name",
                        "BindingAttribute": "CurrentOperationName"
                    }, {
                        "ColumnName": "QtyCreated",
                        "BindingAttribute": "QtyCreated"
                    }, {
                        "ColumnName": "QtyStarted",
                        "BindingAttribute": "QtyStarted"
                    }, {
                        "ColumnName": "QtyCompleted",
                        "BindingAttribute": "QtyCompleted"
                    }, {
                        "ColumnName": "Operator Name",
                        "BindingAttribute": "Transactions/EmployeeId"
                    }, {
                        "ColumnName": "ESignature By",
                        "BindingAttribute": "ESignature"
                    }, ]
                };
                layoutDCS.removeAllRows();
                layoutCheckList.removeAllRows();
                selectedUnitNumber = unitNumberTF.getValue();
                if (selectedUnitNumber != "") {
                    var viewData = {};
                    viewData.EntityName = "Unit";
                    viewData.Condition = [{
                        ColumnName: "UnitNumber",
                        Value: selectedUnitNumber
                    }];
                    viewData.Projection = {
                        UnitKey: true,
                        OrderItemObj: {
                            OrderItemNumber: true,
                            OrderKey: {
                                OrderNumber: true,
                                PlannedCompletionDate: true
                            }
                        }
                    };
                    viewData.TimeZone = [{
                        ColumnName: "PlannedCompletionDate"
                    }];
                    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                        success: function(data) {
                            console.log("data==", data);
                            if (data != null && data.length > 0) {
                                plannedCompletionDateTV.setText(data[0].PlannedCompletionDate.split(" ")[0]);
                                serverResponseTV.setText("");
                                unitKey = data[0].UnitKey;
                                unitKey1 = unitKey;
                                historyModel.setData(data[0]);
                                sap.ui.getCore().setModel(historyModel, "unitModelValue");
                                printButton.setEnabled(true);
                                pdfButton.setEnabled(true);
                            } else {
                                serverResponseTV.setText("Invalid unit number.");
                                orderNumberTV.setText("");
                                rderItemNumberTV.setText("");
                                plannedCompletionDateTV.setText("");
                                unitKey = 0;
                                printButton.setEnabled(false);
                                pdfButton.setEnabled(false);
                            }
                            var viewData = {};
                            viewData.EntityName = "UnitHistory";
                            viewData.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }];
                            viewData.Projection = UNIT_HISTORY_PROJECTION;
                            viewData.TimeZone = [{
                                ColumnName: "CreationTime"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                                success: function(data) {
                                    historyPrint = data;
                                    unitHistoryTable.setVisibleRowCount(data.length + 1);
                                    var unitHistoryModel = new sap.ui.model.json.JSONModel();
                                    unitHistoryModel.setData({
                                        unitHistoryRows: data,
                                        unitHistoryCols: unitHistoryCols
                                    });
                                    unitHistoryTable.setModel(unitHistoryModel);
                                    unitHistoryTable.bindAggregation("columns", "/unitHistoryCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    unitHistoryTable.bindRows("/unitHistoryRows");
                                    // DCS
                                    // Table
                                    // Started
                                    // from
                                    // here
                                    if (unitKey != null) {
                                        var viewData = {};
                                        viewData.EntityName = "ConfigurationValues";
                                        viewData.Condition = [{
                                            ColumnName: "ConfigurationAttribute.AttributeName",
                                            Value: "DataCollectionSet"
                                        }, {
                                            ColumnName: "ConfigurationAttribute.EntityType",
                                            Value: "Operation"
                                        }];
                                        viewData.Projection = {
                                            AttributeValues: true
                                        };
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
                                            success: function(data) {
                                                console.log("Dcs Data", data);
                                                DataCollectionListArray = [];
                                                var results = data;
                                                console.log("results length", results.length);
                                                if (results != null && results.length > 0) {
                                                    for (var index = 0; index < results.length; index++) {
                                                        var configDCSString = results[index].AttributeValues;
                                                        if (configDCSString != null && configDCSString != "") {
                                                            var configDCSStringArray = configDCSString.split(";");
                                                            for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
                                                                if (configDCSStringArray[indexDCS] != "" && DataCollectionListArray.indexOf(configDCSStringArray[indexDCS]) == -1) DataCollectionListArray[DataCollectionListArray.length] = configDCSStringArray[indexDCS];
                                                            }
                                                        }
                                                    }
                                                    for (var dcIndex = 0; dcIndex < DataCollectionListArray.length; dcIndex++) {
                                                        loadDCSData(DataCollectionListArray[dcIndex]);
                                                    }
                                                }
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                            },
                                        });
                                        /**************************Check List*********************/
                                        var viewData = {};
                                        viewData.EntityName = "ConfigurationValues";
                                        viewData.Condition = [{
                                            ColumnName: "ConfigurationAttribute.AttributeName",
                                            Value: "CheckList"
                                        }];
                                        viewData.Projection = {
                                            AttributeValues: true
                                        };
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
                                            success: function(data) {
                                                console.log("CheckList Data", data);
                                                CheckListArray = [];
                                                var results = data;
                                                console.log("results length", results.length);
                                                if (results != null && results.length > 0) {
                                                    for (var index = 0; index < results.length; index++) {
                                                        var configCheckListString = results[index].AttributeValues;
                                                        if (configCheckListString != null && configCheckListString != "") {
                                                            var configCheckListStringArray = configCheckListString.split(";");
                                                            for (var indexCheckList = 0; indexCheckList < (configCheckListStringArray.length - 1); indexCheckList++) {
                                                                if (configCheckListStringArray[indexCheckList] != "" && CheckListArray.indexOf(configCheckListStringArray[indexCheckList]) == -1) CheckListArray[CheckListArray.length] = configCheckListStringArray[indexCheckList];
                                                            }
                                                        }
                                                    }
                                                    for (var clIndex = 0; clIndex < CheckListArray.length; clIndex++) {
                                                        loadCheckListData(CheckListArray[clIndex]);
                                                    }
                                                }
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                            },
                                        });
                                    }
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                            var consumptionCols = {
                                "cols": [{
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
                                    "ColumnName": "Consumption StartTime",
                                    "BindingAttribute": "ConsumptionStartTime"
                                }, {
                                    "ColumnName": "Consumption EndTime",
                                    "BindingAttribute": "ConsumptionEndTime"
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
                            var viewData = {};
                            viewData.EntityName = "ConsumptionRecord";
                            viewData.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }];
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
                                Comments: true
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
                                success: function(data) {
                                    console.log("consiotion Data--", data);
                                    consumptionPrint = data;
                                    var consumptionModel = new sap.ui.model.json.JSONModel();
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
                            // getCommentsByUnitKey
                            // with
                            // parameters
                            // unitKeyParam:
                            // String as select
                            // ContexId.employeeName
                            // as
                            // EmployeeName,Comment,CreationTime,CollectedAt
                            var commentsCols = {
                                "cols": [{
                                    "ColumnName": "Employee Name",
                                    "BindingAttribute": "ContextObj/EmployeeName"
                                }, {
                                    "ColumnName": "Comments",
                                    "BindingAttribute": "Comment"
                                }, {
                                    "ColumnName": "Creation Time",
                                    "BindingAttribute": "CreationTime"
                                }, {
                                    "ColumnName": "Collected At",
                                    "BindingAttribute": "CollectedAt"
                                }, ]
                            };
                            var viewData = {};
                            viewData.EntityName = "Comments";
                            viewData.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }];
                            viewData.Projection = {
                                ContextObj: {
                                    EmployeeName: true
                                },
                                Comment: true,
                                CreationTime: true,
                                CollectedAt: true
                            };
                            viewData.TimeZone = [{
                                ColumnName: "CreationTime"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                                success: function(data) {
                                    commentsPrint = data;
                                    console.log("Comment Data", data);
                                    var commentsModel = new sap.ui.model.json.JSONModel();
                                    commentsModel.setData({
                                        commentsRows: data,
                                        commentsCols: commentsCols
                                    });
                                    commentsTable.setModel(commentsModel);
                                    commentsTable.bindAggregation("columns", "/commentsCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    commentsTable.setVisibleRowCount(data.length + 1);
                                    commentsTable.bindRows("/commentsRows");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                            var defectsCols = {
                                "cols": [{
                                    "ColumnName": "Employee Name",
                                    "BindingAttribute": "DefectContext/EmployeeName"
                                }, {
                                    "ColumnName": "DefectCode",
                                    "BindingAttribute": "DefectCode"
                                }, {
                                    "ColumnName": "Creation Time",
                                    "BindingAttribute": "UnitHistoryObj/CreationTime"
                                }, {
                                    "ColumnName": "Operation Name",
                                    "BindingAttribute": "UnitHistoryObj/CurrentOperationName"
                                }, ]
                            };
                            var viewData = {};
                            viewData.EntityName = "DefectLog";
                            viewData.Match = {
                                UnitHistoryObj: {
                                    UnitKey: {
                                        UnitKey: unitKey
                                    }
                                }
                            };
                            viewData.Projection = {
                                DefectCode: true,
                                DefectContext: {
                                    EmployeeName: true
                                },
                                UnitHistoryObj: {
                                    CurrentOperationName: true,
                                    CreationTime: true
                                }
                            };
                            viewData.TimeZone = [{
                                ColumnName: "CreationTime"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                                    defectsPrint = data;
                                    console.log("Defact Data", data);
                                    var defectsModel = new sap.ui.model.json.JSONModel();
                                    defectsModel.setData({
                                        defectsRows: data,
                                        defectsCols: defectsCols
                                    });
                                    defectsTable.setModel(defectsModel);
                                    defectsTable.bindAggregation("columns", "/defectsCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    defectsTable.setVisibleRowCount(data.length + 1);
                                    defectsTable.bindRows("/defectsRows");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                            // ScrapLog started from
                            // here.
                            var scrapCols = {
                                "cols": [{
                                    "ColumnName": "Employee Name",
                                    "BindingAttribute": "ScrapUser"
                                }, {
                                    "ColumnName": "ScrapQty",
                                    "BindingAttribute": "ScrapQty"
                                }, {
                                    "ColumnName": "Scrap Time",
                                    "BindingAttribute": "ScrapTime"
                                }, {
                                    "ColumnName": "Scrap Reason Code",
                                    "BindingAttribute": "ScrapReasonCode"
                                }, ]
                            };
                            var viewData = {};
                            viewData.EntityName = "UnitScrapLog";
                            viewData.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }];
                            viewData.Projection = {
                                ScrapUser: true,
                                ScrapQty: true,
                                ScrapTime: true,
                                ScrapReasonCode: true
                            };
                            viewData.TimeZone = [{
                                ColumnName: "ScrapTime"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                                success: function(data) {
                                    console.log("ScrapLog Data-", data);
                                    var scrapModel = new sap.ui.model.json.JSONModel();
                                    scrapLogPrint = data;
                                    scrapModel.setData({
                                        scrapRows: data,
                                        scrapCols: scrapCols
                                    });
                                    scrapTable.setModel(scrapModel);
                                    scrapTable.bindAggregation("columns", "/scrapCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    scrapTable.setVisibleRowCount(data.length + 1);
                                    scrapTable.bindRows("/scrapRows");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                            // Unit holdRelease
                            // started from
                            // here
                            var holdReleaseCols = {
                                "cols": [{
                                    "ColumnName": "Employee Name",
                                    "BindingAttribute": "HoldUser"
                                }, {
                                    "ColumnName": "HoldQty",
                                    "BindingAttribute": "HoldQty"
                                }, {
                                    "ColumnName": "Hold Time",
                                    "BindingAttribute": "HoldTime"
                                }, {
                                    "ColumnName": "Hold Reason Code",
                                    "BindingAttribute": "HoldReasonCode"
                                }, {
                                    "ColumnName": "Employee Name",
                                    "BindingAttribute": "ReleaseUser"
                                }, {
                                    "ColumnName": "ReleaseQty",
                                    "BindingAttribute": "ReleaseQty"
                                }, {
                                    "ColumnName": "Release Time",
                                    "BindingAttribute": "ReleaseTime"
                                }, {
                                    "ColumnName": "Release Reason Code",
                                    "BindingAttribute": "ReleaseReasonCode"
                                }, ]
                            };
                            var viewData = {};
                            viewData.EntityName = "UnitHoldReleaseLog";
                            viewData.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }];
                            viewData.Projection = {
                                HoldUser: true,
                                HoldQty: true,
                                HoldTime: true,
                                HoldReasonCode: true,
                                ReleaseUser: true,
                                ReleaseQty: true,
                                ReleaseTime: true,
                                ReleaseReasonCode: true
                            };
                            viewData.TimeZone = [{
                                ColumnName: "HoldTime"
                            }, {
                                ColumnName: "ReleaseTime"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                                success: function(data) {
                                    console.log("Hold and scraplog Data-", data);
                                    var holdReleaseModel = new sap.ui.model.json.JSONModel();
                                    holdReleasePrint = data;
                                    holdReleaseModel.setData({
                                        holdReleaseRows: data,
                                        holdReleaseCols: holdReleaseCols
                                    });
                                    holdReleaseTable.setModel(holdReleaseModel);
                                    holdReleaseTable.bindAggregation("columns", "/holdReleaseCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    holdReleaseTable.setVisibleRowCount(data.length + 1);
                                    holdReleaseTable.bindRows("/holdReleaseRows");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                            var DeviationCols = {
                                "cols": [{
                                    "ColumnName": "Sequence Id",
                                    "BindingAttribute": "SequenceId"
                                }, {
                                    "ColumnName": "Unit Number",
                                    "BindingAttribute": "UnitObj/UnitNumber"
                                }, {
                                    "ColumnName": "DCS Source",
                                    "BindingAttribute": "DataSource"
                                }, {
                                    "ColumnName": "DCS Source Name",
                                    "BindingAttribute": "DataSourceName"
                                }, {
                                    "ColumnName": "Lower Limit",
                                    "BindingAttribute": "LowerLimit"
                                }, {
                                    "ColumnName": "Upper Limit",
                                    "BindingAttribute": "UpperLimit"
                                }, {
                                    "ColumnName": "Deviation",
                                    "BindingAttribute": "Deviation"
                                }, {
                                    "ColumnName": "Comments",
                                    "BindingAttribute": "Comments"
                                }, {
                                    "ColumnName": "OpenedAt",
                                    "BindingAttribute": "OpenedAt"
                                }, {
                                    "ColumnName": "OpenedBy",
                                    "BindingAttribute": "OpenedContextObj/EmployeeName"
                                }, {
                                    "ColumnName": "ClosedAt",
                                    "BindingAttribute": "ClosedAt"
                                }, {
                                    "ColumnName": "ClosedBy",
                                    "BindingAttribute": "ClosedContextObj/EmployeeName"
                                }, {
                                    "ColumnName": "Deviation Status",
                                    "BindingAttribute": "Status"
                                }, ]
                            };
                            var DeviationModel = new sap.ui.model.json.JSONModel();
                            // this view is use to get history of Deviation Log.
                            var viewData = {};
                            viewData.EntityName = "Deviation";
                            viewData.Match = {
                                UnitObj: {
                                    UnitNumber: selectedUnitNumber
                                }
                            };
                            viewData.TimeZone = [{
                                ColumnName: "OpenedAt"
                            }, {
                                ColumnName: "ClosedAt"
                            }];
                            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                            viewData.Projection = {
                                OpenedAt: true,
                                SequenceId: true,
                                NotifiedTo: true,
                                Notification: true,
                                NotificationSent: true,
                                Status: true,
                                UnitObj: {
                                    UnitNumber: true
                                },
                                DataSource: true,
                                DataSourceName: true,
                                LowerLimit: true,
                                UpperLimit: true,
                                Deviation: true,
                                Comments: true,
                                ClosedAt: true,
                                OpenedContextObj: {
                                    EmployeeName: true
                                },
                                ClosedContextObj: {
                                    EmployeeName: true
                                }
                            };
                            viewData.Condition = [{
                                ColumnName: "UnitObj.UnitKey",
                                Value: unitKey
                            }];
                            viewData.OrderBy = [{
                                ColumnName: "Status",
                                Desc: true
                            }];
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryServiceDeviation.xsjs",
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
                                    console.log("Deviation LOG Data-", data);
                                    DeviationLogPrint = data;
                                    DeviationModel.setData({
                                        DeviationRows: data,
                                        DeviationCols: DeviationCols
                                    });
                                    DeviationTable.setModel(DeviationModel);
                                    DeviationTable.bindAggregation("columns", "/DeviationCols/cols", function(sId, oContext) {
                                        var textTV = new sap.ui.commons.TextView();
                                        var bindString = oContext.getProperty("BindingAttribute");
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ColumnName}",
                                            template: textTV.bindText(bindString),
                                            sortProperty: bindString,
                                            filterProperty: bindString
                                        });
                                    });
                                    DeviationTable.bindRows("/DeviationRows");
                                }
                            });
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                        },
                    });
                } else {
                    serverResponseTV.setText("Please enter the unit number !");
                }
            }
        });

        function updatePDFQuery(oper) {
            if (oper != "CreateCustomQueryData" && oper != "deleteCustomQueryData") var param = unitNumberTF.getValue();
            else var param = dcsAllObject
            if (param != "") {
                var viewData = {};
                viewData.FormName = "eDHR";
                viewData.QueryName = "eDHR UnitHistory_Query";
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
                    async: false,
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
        // this function is use to load dcs data.
        function loadDCSData(dcsName) {
            console.log("check print dcs table ", dcsName);
            var viewData = {};
            viewData.EntityName = "DataCollectionSetAttribute";
            viewData.Condition = [{
                ColumnName: "DcsName",
                Value: dcsName
            }];
            viewData.Projection = {
                DcsName: true,
                AttributeName: true,
                AttributeType: true,
                Length: true,
                Precision: true,
                LowerLimit: true,
                UpperLimit: true,
                DefaultValue: true
            };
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
                success: function(data) {
                    dcscolumn = data;
                    console.log("DCS DATA-", dcscolumn);
                    console.log("DCSTABLE DATA-", data);
                    var dcsModel = new sap.ui.model.json.JSONModel();
                    var dcsCols = data;
                    if (data != null && data.length > 0) {
                        var firstColumn = [{
                            "AttributeName": "SerialNumber",
                            "ModifiedAttributeName": "SerialNumber"
                        }];
                        for (var index = 0; dcsCols.length > index; index++) {
                            var currentRow = dcsCols[index];
                            console.log("chk----->", currentRow);
                            if (currentRow.AttributeName != null && currentRow.LowerLimit != null && currentRow.UpperLimit != null) {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + currentRow.LowerLimit + " - " + currentRow.UpperLimit + "," + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            } else if (currentRow.AttributeName != null) {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            }
                            if (currentRow.AttributeType != null && currentRow.AttributeType == "LocalDate") {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            }
                        }
                        var operationColumn = {
                            "AttributeName": "OperationName",
                            "ModifiedAttributeName": "OperationName"
                        };
                        firstColumn.push(operationColumn);
                        var currentimeColumn = {
                            "AttributeName": "DataCollectedTime",
                            "ModifiedAttributeName": "DataCollectedTime"
                        };
                        firstColumn.push(currentimeColumn);
                        dcsCols = firstColumn;
                        console.log("dcsCols", dcsCols);
                        console.log("unitKey inside DCS=" + unitKey);
                        var viewData = {};
                        viewData.EntityName = dcsName;
                        viewData.Condition = viewData.Projection = {};
                        viewData.Cmd = "GET";
                        viewData.UnitKey = unitKey;
                        viewData.EquipmentName = "";
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                                console.log("dcsVals" + JSON.stringify(data) + data.length);
                                if (data != null && data.length > 0) {
                                    var table = new sap.ui.table.DataTable({
                                        width: '1030px',
                                        selectionMode: sap.ui.table.SelectionMode.Single,
                                        editable: true,
                                    });
                                    layoutDCS.createRow(createPanelAndAddObject(dcsName, table));
                                    for (var i = 0; i < data.length; i++) {
                                        for (key in data[i]) {
                                            var textValue = data[i][key];
                                            if (typeof textValue !== "object" && typeof textValue === "string" && textValue.indexOf("/Date(") > -1) {
                                                var startIndex = textValue.indexOf("(");
                                                var endIndex = textValue.indexOf(")");
                                                var tempValue = textValue.substring(startIndex + 1, endIndex);
                                                var tempDate = new Date(parseInt(tempValue));
                                                data[i][key] = tempDate.toDateString();
                                            }
                                        }
                                    }
                                    dcsModel.setData({
                                        dcsCols: dcsCols,
                                        dcsRows: data
                                    });
                                    var printDcs = {};
                                    printDcs.Name = dcsName;
                                    printDcs.Column = dcsCols;
                                    printDcs.Rows = data;
                                    dcsAllObject[dcsAllObject.length] = printDcs;
                                    console.log("ALL DCS DATA--->", dcsAllObject);
                                    table.setModel(dcsModel);
                                    table.bindAggregation("columns", "/dcsCols", function(sId, oContext) {
                                        var textTF = new sap.ui.commons.TextField();
                                        textTF.setEditable(false);
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ModifiedAttributeName}",
                                            template: textTF.bindValue(oContext.getProperty("AttributeName")),
                                        });
                                    });
                                    table.setVisibleRowCount(data.length);
                                    table.bindRows("/dcsRows");
                                }
                            }
                        });
                    }
                }
            });
        }
        var checkListCols = {
            "cols": [{
                "ColumnName": "CheckList Item Name",
                "BindingAttribute": "CheckListItemName"
            }, {
                "ColumnName": "CheckList Status",
                "BindingAttribute": "CheckListItemValue"
            }]
        };
        // this function is use to load dcs data.
        function loadCheckListData(checkListName) {
            var viewData = {};
            viewData.EntityName = "CheckListData";
            viewData.Condition = [{
                ColumnName: "UnitKey",
                Value: unitKey
            }, {
                ColumnName: "CheckListName",
                Value: checkListName
            }];
            viewData.Projection = {
                //CheckListName:true,
                CheckListItemName: true,
                CheckListItemValue: true,
            };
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
                success: function(data) {
                    console.log("Check List Data-", data);
                    var checkListModel = new sap.ui.model.json.JSONModel();
                    if (data != null && data.length > 0) {
                        var checkListTable = new sap.ui.table.DataTable({
                            width: '1030px',
                            selectionMode: sap.ui.table.SelectionMode.Single,
                            editable: true,
                        });
                        layoutCheckList.createRow(createPanelAndAddObject(checkListName, checkListTable));
                        checkListModel.setData({
                            checkListRows: data,
                            checkListCols: checkListCols
                        });
                        var printchk = {};
                        printchk.Name = checkListName;
                        printchk.Rows = data;
                        checkListAllObject[checkListAllObject.length] = printchk;
                        checkListTable.setModel(checkListModel);
                        checkListTable.bindAggregation("columns", "/checkListCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        checkListTable.setVisibleRowCount(data.length + 1 + 1);
                        checkListTable.bindRows("/checkListRows");
                    }
                }
            });
        }
        var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/OrderItemObj/OrderKey/OrderNumber");
        var orderNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Number :"
        });
        var plannedCompletionDateTV = new sap.ui.commons.TextView();
        var plannedCompletionDateTVLabel = new sap.ui.commons.Label({
            text: "Planned Completion Date :"
        });
        var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/OrderItemObj/OrderItemNumber");
        var rderItemNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Item Number :"
        });
        var serverResponseTV = sap.ui.getCore().byId("UnitHistoryStatus");
        if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("UnitHistoryStatus", {
            tooltip: "Results"
        });
        serverResponseTV.setText("");
        // this function is use to print eDHR page.
        var printButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (validate()) {
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    var unitNo = unitNumberTF.getValue();
                    var orderNo = orderNumberTV.getText();
                    var orderItemNo = rderItemNumberTV.getText();
                    var pcDate = plannedCompletionDateTV.getText();
                    winprint = window.open("", "NGIMES", sOption);
                    winprint.document.write("<html>");
                    winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
                    winprint.document.write("</head>");
                    winprint.document.write("<body background=Lightblue>");
                    winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
                    winprint.document.write('<center><h2 style="font-family:Arial;">eDHR Report</h2></center>');
                    winprint.document.write("<table ><tr><td>Unit Number          </td><td>:" + unitNo + "</td></tr>");
                    winprint.document.write("<tr><td>Order Number        </td><td>:" + orderNo + "</td></tr>");
                    winprint.document.write("<tr><td>OrderItem Number    </td><td>:" + orderItemNo + "</td></tr>");
                    winprint.document.write("<tr><td>PlanedCompletionDate </td><td>:" + pcDate + "</td></tr></table>");
                    //*********Start  Unit History Print**************//*  
                    var unitData = historyPrint;
                    var table1 = "<h3>Unit History</h3>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operator Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" + "</tr>";
                    for (var i = 0; i < unitData.length; i++) {
                        if (unitData[i].QtyCreated != null && unitData[i].QtyCreated != undefined) {
                            QtyCreated = unitData[i].QtyCreated
                        } else {
                            QtyCreated = "";
                        }
                        if (unitData[i].QtyStarted != null && unitData[i].QtyStarted != undefined) {
                            QtyStarted = unitData[i].QtyStarted
                        } else {
                            QtyStarted = "";
                        }
                        if (unitData[i].QtyCompleted != null && unitData[i].QtyCompleted != undefined) {
                            QtyCompleted = unitData[i].QtyCompleted
                        } else {
                            QtyCompleted = "";
                        }
                        if (unitData[i].ESignature != null && unitData[i].ESignature != undefined) {
                            eSignature = unitData[i].ESignature
                        } else {
                            eSignature = "";
                        }
                        if (unitData[i].CurrentOperationName != null && unitData[i].CurrentOperationName != undefined) {
                            Current_OperationName = unitData[i].CurrentOperationName
                        } else {
                            Current_OperationName = "";
                        }
                        if (unitData[i].Status != null && unitData[i].Status != undefined) {
                            StatusData = unitData[i].Status
                        } else {
                            StatusData = "";
                        }
                        if (unitData[i].Transactions.EmployeeId != null && unitData[i].Transactions.EmployeeId != undefined) {
                            Employee_Id = unitData[i].Transactions.EmployeeId
                        } else {
                            Employee_Id = "";
                        }
                        if (unitData[i].Transactions.ProductionLine != null && unitData[i].Transactions.ProductionLine != undefined) {
                            Production_Line = unitData[i].Transactions.ProductionLine
                        } else {
                            Production_Line = "";
                        }
                        if (unitData[i].Transactions.EquipmentName != null && unitData[i].Transactions.EquipmentName != undefined) {
                            Equipment_Name = unitData[i].Transactions.EquipmentName
                        } else {
                            Equipment_Name = "";
                        }
                        if (unitData[i].CreationTime != null && unitData[i].CreationTime != undefined) {
                            Creation_Time = unitData[i].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Production_Line) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCreated) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyStarted) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QtyCompleted) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Id) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (eSignature) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Data Collection Set Print**************//*  
                    var table2 = "<table style='border-collapse:collapse; border:2px solid black;padding: 5px;'width='100%' >" + "<tr><h3>DataCollection</h3></tr>";
                    for (var index = 0; index < dcsAllObject.length; index++) {
                        var currentRow = dcsAllObject[index].Column;
                        table2 += "<p>" + dcsAllObject[index].Name + "</p>";
                        table2 += "<table style='border-collapse:collapse; border:1px solid black;padding: 5px;'width='100%'><tr>";
                        for (i = 0; i < currentRow.length; i++) {
                            if (currentRow[i].ModifiedAttributeName != null && currentRow[i].ModifiedAttributeName != undefined) {
                                ModifiedAttribute_Name = currentRow[i].ModifiedAttributeName
                            } else {
                                ModifiedAttribute_Name = ' ';
                            }
                            table2 += "<th style='border : 1px solid black;padding: 5px;' width='8%'>" + ModifiedAttribute_Name + "</th>";
                        }
                        var row = dcsAllObject[index].Rows;
                        table2 += "<tr>";
                        for (i = 0; i < currentRow.length; i++) {
                            table2 += "<td ><table style='border : 1px solid black;padding: 5px; width:100%;'><th >";
                            for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
                                //mycode 
                                if (row[checkIndex][currentRow[i].AttributeName] != null && row[checkIndex][currentRow[i].AttributeName] != undefined) {
                                    Attribute_Name = row[checkIndex][currentRow[i].AttributeName]
                                } else {
                                    Attribute_Name = '-';
                                }
                                table2 += "<tr ><td style='border : 1px solid black;padding: 5px;width:100%;'> " + (Attribute_Name) + " </td>" + "</tr>";
                            }
                            table2 += "</th></table></td>";
                        }
                        table2 += "</tr>";
                        table2 += "</tr>";
                        table2 += "</table>";
                    }
                    winprint.document.write('</table>');
                    //*********Start  CheckList Print**************//*  
                    var table3 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>CheckList</h3></tr>";
                    for (var clIndex = 0; clIndex < checkListAllObject.length; clIndex++) {
                        var currentRow = checkListAllObject[clIndex].Rows;
                        table3 += "<p>" + checkListAllObject[clIndex].Name + "</p>";
                        table3 += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Item Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Status</th></tr>";
                        for (var checkIndex = 0; checkIndex < currentRow.length; checkIndex++) {
                            if (currentRow[checkIndex].CheckListItemName != null && currentRow[checkIndex].CheckListItemName != undefined) {
                                CheckListItem_Name = currentRow[checkIndex].CheckListItemName
                            } else {
                                CheckListItem_Name = "";
                            }
                            if (currentRow[checkIndex].CheckListItemValue != null && currentRow[checkIndex].CheckListItemValue != undefined) {
                                CheckListItem_Value = currentRow[checkIndex].CheckListItemValue
                            } else {
                                CheckListItem_Value = "";
                            }
                            table3 += "<tr td style='border : 2px solid black;'>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CheckListItem_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CheckListItem_Value) + '</td>' + "</tr>";
                        }
                        table3 += "</table>";
                    }
                    winprint.document.write('</table>');
                    //*********Start  Consumption Print**************//*  
                    var consumData = consumptionPrint;
                    var table4 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Consumption</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartSerial</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Bom Item Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ConsumedQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlannedQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Consumption startTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Consumption EndTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Workflow Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>User Name</th>" + "</tr>";
                    for (var i = 0; i < consumData.length; i++) {
                        if (consumData[i].PartSerial != null && consumData[i].PartSerial != undefined) {
                            Part_Serial = consumData[i].PartSerial
                        } else {
                            Part_Serial = "";
                        }
                        if (consumData[i].ConsumedPart.PartName != null && consumData[i].ConsumedPart.PartName != undefined) {
                            Part_Name = consumData[i].ConsumedPart.PartName
                        } else {
                            Part_Name = "";
                        }
                        if (consumData[i].BomItemKey.BomItemName != null && consumData[i].BomItemKey.BomItemName != undefined) {
                            BomItem_Name = consumData[i].BomItemKey.BomItemName
                        } else {
                            BomItem_Name = "";
                        }
                        if (consumData[i].ConsumedQty != null && consumData[i].ConsumedQty != undefined) {
                            Consumed_Qty = consumData[i].ConsumedQty
                        } else {
                            Consumed_Qty = "";
                        }
                        if (consumData[i].PlannedQty != null && consumData[i].PlannedQty != undefined) {
                            Planned_Qty = consumData[i].PlannedQty
                        } else {
                            Planned_Qty = "";
                        }
                        if (consumData[i].ConsumptionStartTime != null && consumData[i].ConsumptionStartTime != undefined) {
                            Consumption_StartTime = consumData[i].ConsumptionStartTime
                        } else {
                            Consumption_StartTime = "";
                        }
                        if (consumData[i].WorkflowKey.WorkflowName != null && consumData[i].WorkflowKey.WorkflowName != undefined) {
                            Workflow_Name = consumData[i].WorkflowKey.WorkflowName
                        } else {
                            Workflow_Name = "";
                        }
                        if (consumData[i].Comments != null && consumData[i].Comments != undefined) {
                            CommentsData = consumData[i].Comments
                        } else {
                            CommentsData = "";
                        }
                        if (consumData[i].Operation != null && consumData[i].Operation != undefined) {
                            OperationData = consumData[i].Operation
                        } else {
                            OperationData = "";
                        }
                        if (consumData[i].UserName != null && consumData[i].UserName != undefined) {
                            User_Name = consumData[i].UserName
                        } else {
                            User_Name = "";
                        }
                        if (consumData[i].ConsumptionEndTime != null && consumData[i].ConsumptionEndTime != undefined) {
                            ConsumptionEnd_Time = consumData[i].ConsumptionEndTime
                        } else {
                            ConsumptionEnd_Time = "";
                        }
                        table4 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Serial) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (BomItem_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumed_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Planned_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumption_StartTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ConsumptionEnd_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Workflow_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentsData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (OperationData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (User_Name) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Comments Print**************//*  
                    var commentData = commentsPrint;
                    var table5 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Comments</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Collected At</th>" + "</tr>";
                    for (var i = 0; i < commentData.length; i++) {
                        if (commentData[i].Comment != null && commentData[i].Comment != undefined) {
                            CommentData = commentData[i].Comment
                        } else {
                            CommentData = "";
                        }
                        if (commentData[i].ContextObj.EmployeeName != null && commentData[i].ContextObj.EmployeeName != undefined) {
                            EmployeeNameData = commentData[i].ContextObj.EmployeeName
                        } else {
                            EmployeeNameData = "";
                        }
                        if (commentData[i].CreationTime != null && commentData[i].CreationTime != undefined) {
                            Creation_Time = commentData[i].CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (commentData[i].CollectedAt != null && commentData[i].CollectedAt != undefined) {
                            Collected_At = commentData[i].CollectedAt
                        } else {
                            Collected_At = "";
                        }
                        table5 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EmployeeNameData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Collected_At) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Defects Print**************//*  
                    var defectData = defectsPrint;
                    var table6 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Defects</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DefectCode</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Namet</th>" + "</tr>";
                    for (var i = 0; i < defectData.length; i++) {
                        if (defectData[i].DefectCode != null && defectData[i].DefectCode != undefined) {
                            Defect_Code = defectData[i].DefectCode
                        } else {
                            Defect_Code = "";
                        }
                        if (defectData[i].DefectContext.EmployeeName != null && defectData[i].DefectContext.EmployeeName != undefined) {
                            Employee_Name = defectData[i].DefectContext.EmployeeName
                        } else {
                            Employee_Name = "";
                        }
                        if (defectData[i].UnitHistoryObj.CreationTime != null && defectData[i].UnitHistoryObj.CreationTime != undefined) {
                            Creation_Time = defectData[i].UnitHistoryObj.CreationTime
                        } else {
                            Creation_Time = "";
                        }
                        if (defectData[i].UnitHistoryObj.CurrentOperationName != null && defectData[i].UnitHistoryObj.CurrentOperationName != undefined) {
                            CurrentOperation_Name = defectData[i].UnitHistoryObj.CurrentOperationName
                        } else {
                            CurrentOperation_Name = "";
                        }
                        table6 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Defect_Code) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CurrentOperation_Name) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Scrap Log Print**************//*  
                    var scrapData = scrapLogPrint;
                    var table7 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Scrap Log</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ScrapQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Scrap Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Scrap Reason Code</th>" + "</tr>";
                    for (var i = 0; i < scrapData.length; i++) {
                        if (scrapData[i].ScrapUser != null && scrapData[i].ScrapUser != undefined) {
                            Scrap_User = scrapData[i].ScrapUser
                        } else {
                            Scrap_User = "";
                        }
                        if (scrapData[i].ScrapQty != null && scrapData[i].ScrapQty != undefined) {
                            Scrap_Qty = scrapData[i].ScrapQty
                        } else {
                            Scrap_Qty = "";
                        }
                        if (scrapData[i].ScrapTime != null && scrapData[i].ScrapTime != undefined) {
                            Scrap_Time = scrapData[i].ScrapTime
                        } else {
                            Scrap_Time = "";
                        }
                        if (scrapData[i].ScrapReasonCode != null && scrapData[i].ScrapReasonCode != undefined) {
                            ScrapReason_Code = scrapData[i].ScrapReasonCode
                        } else {
                            ScrapReason_Code = "";
                        }
                        table7 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Scrap_User) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Scrap_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Scrap_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ScrapReason_Code) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Hold Release Log Print**************//*  
                    var holdReleaseData = holdReleasePrint;
                    var table8 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>HoldRelease Log</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>HoldQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Hold Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Hold Reason Code</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReleaseQty</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Release Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Release Reason Code</th>" + "</tr>";
                    for (var i = 0; i < holdReleaseData.length; i++) {
                        if (holdReleaseData[i].HoldUser != null && holdReleaseData[i].HoldUser != undefined) {
                            Hold_User = holdReleaseData[i].HoldUser
                        } else {
                            Hold_User = "";
                        }
                        if (holdReleaseData[i].HoldQty != null && holdReleaseData[i].HoldQty != undefined) {
                            Hold_Qty = holdReleaseData[i].HoldQty
                        } else {
                            Hold_Qty = "";
                        }
                        if (holdReleaseData[i].HoldTime != null && holdReleaseData[i].HoldTime != undefined) {
                            Hold_Time = holdReleaseData[i].HoldTime
                        } else {
                            Hold_Time = "";
                        }
                        if (holdReleaseData[i].HoldReasonCode != null && holdReleaseData[i].HoldReasonCode != undefined) {
                            HoldReason_Code = holdReleaseData[i].HoldReasonCode
                        } else {
                            HoldReason_Code = "";
                        }
                        if (holdReleaseData[i].ReleaseUser != null && holdReleaseData[i].ReleaseUser != undefined) {
                            Release_User = holdReleaseData[i].ReleaseUser
                        } else {
                            Release_User = "";
                        }
                        if (holdReleaseData[i].ReleaseQty != null && holdReleaseData[i].ReleaseQty != undefined) {
                            Release_Qty = holdReleaseData[i].ReleaseQty
                        } else {
                            Release_Qty = "";
                        }
                        if (holdReleaseData[i].ReleaseTime != null && holdReleaseData[i].ReleaseTime != undefined) {
                            Release_Time = holdReleaseData[i].ReleaseTime
                        } else {
                            Release_Time = "";
                        }
                        if (holdReleaseData[i].ReleaseReasonCode != null && holdReleaseData[i].ReleaseReasonCode != undefined) {
                            ReleaseReason_Code = holdReleaseData[i].ReleaseReasonCode
                        } else {
                            ReleaseReason_Code = "";
                        }
                        table8 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Hold_User) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Hold_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Hold_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (HoldReason_Code) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Release_User) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Release_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Release_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ReleaseReason_Code) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    //*********Start  Deviation Log Print**************//*  
                    var DeviationLogData = DeviationLogPrint;
                    console.log("Deviation check", DeviationLogData);
                    var table9 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Deviation Log</h3></tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SequenceId</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UnitNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DataSource</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DataSourceName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LowerLimit</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UpperLimit</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Deviation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DeviationStatus</th>" + "</tr>";
                    for (var i = 0; i < DeviationLogData.length; i++) {
                        //mycode Start
                        if ("ClosedContextObj" in DeviationLogData[i]) var ClosedContextEmployeeName = DeviationLogData[i].ClosedContextObj.EmployeeName;
                        else var ClosedContextEmployeeName = "";
                        if (DeviationLogData[i].LowerLimit != null && DeviationLogData[i].LowerLimit != undefined) {
                            Lower_Limit = DeviationLogData[i].LowerLimit
                        } else {
                            Lower_Limit = "";
                        }
                        if (DeviationLogData[i].UpperLimit != null && DeviationLogData[i].UpperLimit != undefined) {
                            Upper_Limit = DeviationLogData[i].UpperLimit
                        } else {
                            Upper_Limit = "";
                        }
                        if (DeviationLogData[i].Deviation != null && DeviationLogData[i].Deviation != undefined) {
                            DeviationData = DeviationLogData[i].Deviation
                        } else {
                            DeviationData = "";
                        }
                        if (DeviationLogData[i].Comments != null && DeviationLogData[i].Comments != undefined) {
                            CommentsData = DeviationLogData[i].Comments
                        } else {
                            CommentsData = "";
                        }
                        if (DeviationLogData[i].OpenedAt != null && DeviationLogData[i].OpenedAt != undefined) {
                            Opened_At = DeviationLogData[i].OpenedAt
                        } else {
                            Opened_At = "";
                        }
                        if (DeviationLogData[i].OpenedContextObj.EmployeeName != null && DeviationLogData[i].OpenedContextObj.EmployeeName != undefined) {
                            Employee_Name = DeviationLogData[i].OpenedContextObj.EmployeeName
                        } else {
                            Employee_Name = "";
                        }
                        if (DeviationLogData[i].ClosedAt != null && DeviationLogData[i].ClosedAt != undefined) {
                            Closed_At = DeviationLogData[i].ClosedAt
                        } else {
                            Closed_At = "";
                        }
                        if (DeviationLogData[i].Status != null && DeviationLogData[i].Status != undefined) {
                            StatusData = DeviationLogData[i].Status
                        } else {
                            StatusData = "";
                        }
                        table9 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DeviationLogData[i].SequenceId) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DeviationLogData[i].UnitObj.UnitNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DeviationLogData[i].DataSource) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DeviationLogData[i].DataSourceName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Lower_Limit) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Upper_Limit) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DeviationData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentsData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Opened_At) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Employee_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Closed_At) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ClosedContextEmployeeName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + '</tr>';
                    }
                    winprint.document.write('</table>');
                    winprint.document.write(table1 + table2 + table3 + table4 + table5 + table6 + table7 + table8 + table9);
                    winprint.document.write('</body></html>');
                    winprint.window.stop();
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
                    updatePDFQuery('CreateCustomQueryData');
                    var pdfData = 'eDHR';
                    var dbdet = schemaPackName;
                    var dsdet = schemaPackName;
                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                    aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                    aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                    aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                    aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                    console.log('2 after pdfConnection', aUrl1);
                    window.open(aUrl1);
                    updatePDFQuery('deleteCustomQueryData');
                }
            }
        });

        function validate() {
            if (unitNumberTF.getValue() == null || unitNumberTF.getValue() == undefined || unitNumberTF.getValue() == '') {
                mbox("ERROR", "Unit Number", "Please Enter the Unit Number");
                return false;
            }
            return true;
        }
        clearallFields();

        function clearallFields() {
            orderNumberTV.setText("");
            rderItemNumberTV.setText("");
            plannedCompletionDateTV.setText("");
            serverResponseTV.setText("");
            historyModel.setData("");
            sap.ui.getCore().setModel(historyModel, "unitModelValue");
            unitHistoryTable.destroyNoData();
            DeviationTable.destroyNoData();
            consumptionTable.destroyNoData();
            commentsTable.destroyNoData();
            defectsTable.destroyNoData();
            scrapTable.destroyNoData();
            holdReleaseTable.destroyNoData();
            unitHistoryTable.clearSelection();
            DeviationTable.clearSelection();
            consumptionTable.clearSelection();
            commentsTable.clearSelection();
            defectsTable.clearSelection();
            scrapTable.clearSelection();
            holdReleaseTable.clearSelection();
        }
        layout.createRow(unitNumberTFLabel, unitNumberTF, searchHistoryButton, printButton, pdfButton);
        layout.createRow(orderNumberTVLabel, orderNumberTV, rderItemNumberTVLabel, rderItemNumberTV, plannedCompletionDateTVLabel, plannedCompletionDateTV);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponseTV);
        layout.createRow(serverResponseMLC);
        var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitStatusCellMLC.setColSpan(10);
        unitStatusCellMLC.addContent(createPanelAndAddObject("Unit History", unitHistoryTable));
        layout.createRow(unitStatusCellMLC);
        var dcsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dcsCellMLC.setColSpan(10);
        dcsCellMLC.addContent(createPanelAndAddObject("Data Collection Set", layoutDCS));
        layout.createRow(dcsCellMLC);
        var checkListCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        checkListCellMLC.setColSpan(10);
        checkListCellMLC.addContent(createPanelAndAddObject("Check Lists", layoutCheckList));
        layout.createRow(checkListCellMLC);
        var consumptionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        consumptionCellMLC.setColSpan(10);
        consumptionCellMLC.addContent(createPanelAndAddObject("Consumption", consumptionTable));
        layout.createRow(consumptionCellMLC);
        var commentsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        commentsCellMLC.setColSpan(10);
        commentsCellMLC.addContent(createPanelAndAddObject("Comments", commentsTable));
        layout.createRow(commentsCellMLC);
        var defectsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        defectsCellMLC.setColSpan(10);
        defectsCellMLC.addContent(createPanelAndAddObject("Defects", defectsTable));
        layout.createRow(defectsCellMLC);
        var scrapCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        scrapCellMLC.setColSpan(10);
        scrapCellMLC.addContent(createPanelAndAddObject("Scrap Log", scrapTable));
        layout.createRow(scrapCellMLC);
        var holdReleaseCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        holdReleaseCellMLC.setColSpan(10);
        holdReleaseCellMLC.addContent(createPanelAndAddObject("HoldRelease Log", holdReleaseTable));
        layout.createRow(holdReleaseCellMLC);
        var DeviationCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        DeviationCellMLC.setColSpan(10);
        DeviationCellMLC.addContent(createPanelAndAddObject("DeviationTable Log", DeviationTable));
        layout.createRow(DeviationCellMLC);
        return layout;
    }
});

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