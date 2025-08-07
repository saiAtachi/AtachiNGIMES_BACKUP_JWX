sap.ui.jsview("com.atachi.base.shopfloor.Non_Std_Transactions", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Non_Std_Transactions";
    },
    createContent: function(oController) {
        var eSignResponseTV = new sap.ui.commons.TextView();
        var unitFromModel = new sap.ui.model.json.JSONModel();
        unitToModel = new sap.ui.model.json.JSONModel();
        var nonStdResponseTV = new sap.ui.commons.TextView();
        var nonStdActionsList = ["Start", "Complete", "Scrap", "Hold", "Release"];
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '100%',
            widths: ['15%', '15%', '15%', '15%', '15%', '25%']
        });
        var fromTitleTV = new sap.ui.commons.TextView({
            text: "From Area"
        });
        var toTitleTV = new sap.ui.commons.TextView({
            text: "To Area"
        });
        var selectedRowIndex = -1;
        var fromProductionLineLabel = new sap.ui.commons.Label({
            text: "Production Line :"
        });
        var fromProductionLineDB = new sap.ui.commons.DropdownBox();
        var fromWorkflowLabel = new sap.ui.commons.Label({
            text: "Workflow Name :"
        });
        var fromWorkflowDB = new sap.ui.commons.DropdownBox();
        var fromWorkflowStepLabel = new sap.ui.commons.Label({
            text: "WorkflowStep Name :"
        });
        var fromWorkflowStepDB = new sap.ui.commons.DropdownBox();
        var toProductionLineLabel = new sap.ui.commons.Label({
            text: "Production Line :"
        });
        var toProductionLineDB = new sap.ui.commons.DropdownBox();
        var toWorkflowLabel = new sap.ui.commons.Label({
            text: "Workflow Name :"
        });
        toWorkflowDB = new sap.ui.commons.DropdownBox();
        var toWorkflowStepLabel = new sap.ui.commons.Label({
            text: "WorkflowStep Name :"
        });
        toWorkflowStepDB = new sap.ui.commons.DropdownBox();
        var fromUnitNumberLabel = new sap.ui.commons.Label({
            text: "Unit Number :"
        });
        var fromUnitNumberTF = new sap.ui.commons.TextField();
        var toUnitNumberLabel = new sap.ui.commons.Label({
            text: "Unit Number :"
        });
        var toUnitNumberTF = new sap.ui.commons.TextField();
        var fromOrderNumberLabel = new sap.ui.commons.Label({
            text: "WorkOrder Number :"
        });
        var fromOrderNumberTF = new sap.ui.commons.TextField();
        var toQuantityLabel = new sap.ui.commons.Label({
            text: "Quantity :"
        });
        var toQuantityTF = new sap.ui.commons.TextField();
        var fromGetUnits = new sap.ui.commons.Button({
            text: "Get From Unit[s]",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var unitNumbervalue = fromUnitNumberTF.getValue();
                if (unitNumbervalue != null && unitNumbervalue != "") {
                    nonStdResponseTV.setText("");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Condition = [{
                        ColumnName: "Status",
                        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                        ConType: "or"
                    }];
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: unitNumbervalue
                        }
                    };
                    viewData.OrderBy = [{
                        ColumnName: "UnitKey.UnitKey",
                        Desc: false
                    }];
                    viewData.Projection = UNIT_STATUS_PROJECTION;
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
                            if (data != null && data.length > 0) {
                                unitFromModel.setData({
                                    unitRows: data
                                });
                                nonStdFromUnitTable.setModel(unitFromModel);
                                nonStdFromUnitTable.bindRows("/unitRows");
                                fromUnitNumberTF.setValueState(sap.ui.core.ValueState.Success);
                            } else {
                                fromOrderNumberTF.setValueState(sap.ui.core.ValueState.Success);
                                fromUnitNumberTF.setValueState(sap.ui.core.ValueState.Error);
                                nonStdResponseTV.setText("Please Enter valid Unit or WorkOrder Number.");
                            }
                        },
                    });
                } else if (fromOrderNumberTF.getValue() != null && fromOrderNumberTF.getValue() != "") {
                    nonStdResponseTV.setText("");
                    var orderNumbervalue = fromOrderNumberTF.getValue();
                    if (orderNumbervalue != null && orderNumbervalue != "") var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Match = {
                        UnitKey: {
                            OrderItemObj: {
                                OrderKey: {
                                    OrderNumber: orderNumbervalue
                                }
                            }
                        }
                    };
                    viewData.Condition = [{
                        ColumnName: "Status",
                        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                        ConType: "or"
                    }];
                    viewData.OrderBy = [{
                        ColumnName: "UnitKey.UnitKey",
                        Desc: false
                    }];
                    viewData.Projection = UNIT_STATUS_PROJECTION;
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
                            if (data != null && data.length > 0) {
                                unitFromModel.setData({
                                    unitRows: data
                                });
                                nonStdFromUnitTable.setModel(unitFromModel);
                                nonStdFromUnitTable.bindRows("/unitRows");
                                fromOrderNumberTF.setValueState(sap.ui.core.ValueState.Success);
                            } else {
                                fromUnitNumberTF.setValueState(sap.ui.core.ValueState.Success);
                                fromOrderNumberTF.setValueState(sap.ui.core.ValueState.Error);
                                nonStdResponseTV.setText("Please Enter valid Unit or WorkOrder Number.");
                            }
                        },
                    });
                } else {
                    fromUnitNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    fromOrderNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    nonStdResponseTV.setText(" Please Enter Unit or WorkOrder Number.");
                }
            }
        });
        var toGetUnits = new sap.ui.commons.Button({
            text: "Get To Unit[s]",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var unitNumbervalue = toUnitNumberTF.getValue();
                if (unitNumbervalue != null && unitNumbervalue != "") {
                    nonStdResponseTV.setText("");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Condition = [{
                        ColumnName: "Status",
                        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                        ConType: "or"
                    }];
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: unitNumbervalue
                        }
                    };
                    viewData.OrderBy = [{
                        ColumnName: "UnitKey.UnitKey",
                        Desc: false
                    }];
                    viewData.Projection = UNIT_STATUS_PROJECTION;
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
                            if (data != null && data.length > 0) {
                                unitToModel.setData({
                                    unitRows: data
                                });
                                nonStdToUnitTable.setModel(unitToModel);
                                nonStdToUnitTable.bindRows("/unitRows");
                                toUnitNumberTF.setValueState(sap.ui.core.ValueState.Success);
                            } else {
                                toUnitNumberTF.setValueState(sap.ui.core.ValueState.Error);
                                nonStdResponseTV.setText("Please Enter valid Unit Number.");
                            }
                        },
                    });
                } else {
                    toUnitNumberTF.setValueState(sap.ui.core.ValueState.Error);
                    nonStdResponseTV.setText(" Please Enter Unit Number.");
                }
            }
        });
        var nonStdActionsLabel = new sap.ui.commons.Label({
            text: "Non Standard Actions :"
        });
        var nonStdActionsDB = new sap.ui.commons.DropdownBox();
        for (var index = 0; index < nonStdActionsList.length; index++) nonStdActionsDB.addItem(new sap.ui.core.ListItem({
            text: nonStdActionsList[index]
        }));
        var executeButton = new sap.ui.commons.Button({
            text: "Execute Action",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                console.log("selectedRowIndex=" + selectedRowIndex);
                if (selectedRowIndex != -1) {
                    var actiontoBePerformed = nonStdActionsDB.getValue();
                    console.log("Action selected:" + actiontoBePerformed);
                    switch (actiontoBePerformed) {
                        case "Start":
                            startUnit();
                            break;
                        case "Complete":
                            completeUnitAction();
                            break;
                        case "Scrap":
                            scrapUnitAction();
                            break;
                        case "Release":
                            releaseUnitAction();
                            break;
                        case "Hold":
                            holdUnitAction();
                            break;
                        default:
                            console.log("Invalid action");
                            break;
                    }
                } else {
                    nonStdResponseTV.setText("Please select unit from left from unit table and continue.");
                }
            }
        });
        var applycheckBox = new sap.ui.commons.CheckBox({
            text: "Apply to Whole Order",
            checked: false,
            change: function() {}
        });
        var nonStdFromUnitTable = sap.ui.getCore().byId("NonStdFromUnitTable");
        if (nonStdFromUnitTable === undefined) nonStdFromUnitTable = new sap.ui.table.DataTable("NonStdFromUnitTable", {
            width: '100%',
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
        });
        nonStdFromUnitTable.removeAllColumns();
        nonStdFromUnitTable.clearSelection();
        var oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/UnitNumber");
        nonStdFromUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Unit Number"
            }),
            template: oControl,
            sortProperty: "UnitKey/UnitNumber",
            filterProperty: "UnitKey/UnitNumber"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/OrderItemObj/OrderKey/OrderNumber");
        nonStdFromUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Order Number"
            }),
            template: oControl,
            sortProperty: "UnitKey/OrderItemObj/OrderKey/OrderNumber",
            filterProperty: "UnitKey/OrderItemObj/OrderKey/OrderNumber"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Status");
        nonStdFromUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Unit Status"
            }),
            template: oControl,
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        nonStdToUnitTable = new sap.ui.table.DataTable({
            width: '100%',
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        nonStdToUnitTable.removeAllColumns();
        nonStdToUnitTable.clearSelection();
        var oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/UnitNumber");
        nonStdToUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Unit Number"
            }),
            template: oControl,
            sortProperty: "UnitKey/UnitNumber",
            filterProperty: "UnitKey/UnitNumber"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/OrderItemObj/OrderKey/OrderNumber");
        nonStdToUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Order Number"
            }),
            template: oControl,
            sortProperty: "UnitKey/OrderItemObj/OrderKey/OrderNumber",
            filterProperty: "UnitKey/OrderItemObj/OrderKey/OrderNumber"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Status");
        nonStdToUnitTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Unit Status"
            }),
            template: oControl,
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        var fromTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        fromTitleMLC.setColSpan(3);
        fromTitleMLC.addContent(fromTitleTV);
        var toTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        toTitleMLC.setColSpan(3);
        toTitleMLC.addContent(toTitleTV);
        layout.createRow(fromTitleMLC, toTitleMLC);
        layout.createRow(fromProductionLineLabel, fromProductionLineDB, new sap.ui.commons.layout.MatrixLayoutCell(), toProductionLineLabel, toProductionLineDB);
        layout.createRow(fromWorkflowLabel, fromWorkflowDB, new sap.ui.commons.layout.MatrixLayoutCell(), toWorkflowLabel, toWorkflowDB);
        layout.createRow(fromWorkflowStepLabel, fromWorkflowStepDB, new sap.ui.commons.layout.MatrixLayoutCell(), toWorkflowStepLabel, toWorkflowStepDB);
        layout.createRow(fromUnitNumberLabel, fromUnitNumberTF, new sap.ui.commons.layout.MatrixLayoutCell(), toUnitNumberLabel, toUnitNumberTF);
        layout.createRow(fromOrderNumberLabel, fromOrderNumberTF, new sap.ui.commons.layout.MatrixLayoutCell(), toQuantityLabel, toQuantityTF);
        layout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), fromGetUnits, new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), toGetUnits);
        layout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), nonStdActionsLabel, nonStdActionsDB, applycheckBox);
        layout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), new sap.ui.commons.layout.MatrixLayoutCell(), executeButton);
        var responseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        responseMLC.setColSpan(6);
        responseMLC.addContent(nonStdResponseTV);
        layout.createRow(responseMLC);
        var nonStdFromUnitTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        nonStdFromUnitTableMLC.setColSpan(3);
        nonStdFromUnitTableMLC.addContent(nonStdFromUnitTable);
        var nonStdToUnitTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        nonStdToUnitTableMLC.setColSpan(3);
        nonStdToUnitTableMLC.addContent(nonStdToUnitTable);
        layout.createRow(nonStdFromUnitTableMLC, nonStdToUnitTableMLC);
        nonStdFromUnitTable.attachRowSelect(function(event) {
            selectedRowIndex = event.getParameter("rowContext");
            console.log("selectedRowIndex in attach row select=" + selectedRowIndex);
            if (selectedRowIndex != null) {
                toUnitNumberTF.setValue(unitFromModel.getProperty("UnitNumber", selectedRowIndex));
                fromUnitNumberTF.setValue(unitFromModel.getProperty("UnitNumber", selectedRowIndex));
                toQuantityTF.setValue(unitFromModel.getProperty("QtyQueued", selectedRowIndex));
                fromOrderNumberTF.setValue(unitFromModel.getProperty("OrderNumber", selectedRowIndex));
            }
        });
        var viewData = {};
        viewData.EntityName = "ProductionLine";
        viewData.Projection = {
            ProductionLineName: true
        };
        viewData.OrderBy = [{
            ColumnName: "ProductionLineName",
            Desc: false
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
            success: function(data) {
                var ProductionLineNameModel = new sap.ui.model.json.JSONModel();
                var productionLineTemplate = new sap.ui.core.ListItem({
                    text: "{NonStdProductionLine>ProductionLineName}"
                });
                ProductionLineNameModel.setData({
                    ProdLineRows: data
                });
                sap.ui.getCore().setModel(ProductionLineNameModel, "NonStdProductionLine");
                fromProductionLineDB.bindItems("NonStdProductionLine>/ProdLineRows", productionLineTemplate);
                toProductionLineDB.bindItems("NonStdProductionLine>/ProdLineRows", productionLineTemplate);
            },
        });
        fromProductionLineDB.attachChange(function() {
            toProductionLineDB.setValue(fromProductionLineDB.getValue());
        });
        viewData = {};
        viewData.EntityName = "Workflow";
        viewData.Projection = {
            WorkflowName: true
        };
        viewData.OrderBy = [{
            ColumnName: "WorkflowName",
            Desc: false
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
            success: function(data) {
                var workflowNameModel = new sap.ui.model.json.JSONModel();
                var workflowNameTemplate = new sap.ui.core.ListItem({
                    text: "{WorkflowNamePath>WorkflowName}"
                });
                workflowNameModel.setData({
                    WorkflowNamePathRows: data
                });
                sap.ui.getCore().setModel(workflowNameModel, "WorkflowNamePath");
                fromWorkflowDB.bindItems("WorkflowNamePath>/WorkflowNamePathRows", workflowNameTemplate);
                toWorkflowDB.bindItems("WorkflowNamePath>/WorkflowNamePathRows", workflowNameTemplate);
                if (data != null && data.length > 0) {
                    fromWorkflowDB.setValue(data[0].WorkflowName);
                    toWorkflowDB.setValue(data[0].WorkflowName);
                    try {
                        fromWorkflowDB.fireChange();
                    } catch (e) {
                        console.log("from", e);
                    }
                    try {
                        toWorkflowDB.fireChange();
                    } catch (e) {
                        console.log("to", e);
                    }
                }
            },
        });
        fromWorkflowStepDB.attachChange(function() {
            refreshFromUnitTable();
        });
        toWorkflowStepDB.attachChange(function() {
            refreshToUnitTable();
        });
        // view GetWorkflowStepsByWorkflowName with parameters
        // workflowNameParam : String as select SourceName
        // from WorkflowStep where
        // WorkflowNameParam.WorkflowName=workflowNameParam;
        fromWorkflowDB.attachChange(function() {
            var workFlowNameValue = fromWorkflowDB.getValue();
            /*
             * $ .get( capaService +
             * "/GetWorkflowStepsByWorkflowName(workflowNameParam='" +
             * workFlowNameValue + "')", function(data) {
             */
            viewData = {};
            viewData.EntityName = "WorkflowStep";
            viewData.Condition = [{
                ColumnName: "WorkflowNameParam.WorkflowName",
                Value: workFlowNameValue,
            }];
            viewData.Projection = {
                SourceName: true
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
                    var workflowStepModel = new sap.ui.model.json.JSONModel();
                    var workflowStepTemplate = new sap.ui.core.ListItem({
                        text: "{WorkflowStepFromPath>SourceName}"
                    });
                    workflowStepModel.setData({
                        WorkflowStepPathRows: data
                    });
                    sap.ui.getCore().setModel(workflowStepModel, "WorkflowStepFromPath");
                    fromWorkflowStepDB.bindItems("WorkflowStepFromPath>/WorkflowStepPathRows", workflowStepTemplate);
                    if (data != null && data.length > 0) {
                        fromWorkflowStepDB.setValue(data[0].SourceName);
                        try {
                            fromWorkflowStepDB.fireChange();
                        } catch (exception) {
                            console.log("Ignore this Message=" + exception.message);
                        }
                    }
                },
            });
        });
        toWorkflowDB.attachChange(function() {
            var workFlowNameValue = toWorkflowDB.getValue();
            console.log("Inside to workflow");
            viewData = {};
            viewData.EntityName = "WorkflowStep";
            viewData.Condition = [{
                ColumnName: "WorkflowNameParam.WorkflowName",
                Value: workFlowNameValue,
            }];
            viewData.Projection = {
                SourceName: true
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
                    console.log("Inside success");
                    var workflowStepModel = new sap.ui.model.json.JSONModel();
                    var workflowStepTemplate = new sap.ui.core.ListItem({
                        text: "{WorkflowStepToPath>SourceName}"
                    });
                    workflowStepModel.setData({
                        WorkflowStepPathRows: data
                    });
                    sap.ui.getCore().setModel(workflowStepModel, "WorkflowStepToPath");
                    toWorkflowStepDB.bindItems("WorkflowStepToPath>/WorkflowStepPathRows", workflowStepTemplate);
                    if (data != null && data.length > 0) {
                        console.log("Inside fireChange");
                        toWorkflowStepDB.setValue(data[0].SourceName);
                        try {
                            toWorkflowStepDB.fireChange();
                        } catch (exception) {
                            console.log("Ignore this Message=" + exception.message);
                        }
                    }
                },
            });
        });

        function startUnit() {
            var status = unitFromModel.getProperty("Status", selectedRowIndex);
            if (status == "UNIT_QUEUED") {
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', unitFromModel.getProperty("UnitStatusKey", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'currentOperationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', toWorkflowDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(myTxt);
                            refreshFromUnitTable();
                            refreshToUnitTable();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(jqXHR.responseText);
                        }
                    }
                });
            } else {
                nonStdResponseTV.setText("This unit in " + status + " status, So this action not allowed");
            }
        }
        var unitDialog = new sap.ui.commons.Dialog();
        unitDialog.setKeepInWindow(true);
        unitDialog.setWidth("500px");
        unitDialog.setHeight("300px");
        unitDialog.setTitle("Reason Code Required");
        unitDialog.setAutoClose(true);
        unitDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        unitDialog.setDefaultButton(buttonClose);
        var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        unitDialog.addContent(unitDialogLayout);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var reasonCodeLabel = new sap.ui.commons.Label({
            text: "Select Reason Code:",
            labelFor: "reasonCodeDropbox"
        });
        var defectCodeLabel = new sap.ui.commons.Label({
            text: "Select Defect Code:",
            labelFor: "defectCodeDropbox"
        });
        var reasonCodeDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        var reasonCodeCompleteDB = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        var defectCodeDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        var reasonCodeTemplate = new sap.ui.core.ListItem({
            text: "{reasonCodeNameList>ReasonCodesName}"
        });
        var defectReasonCodeTemplate = new sap.ui.core.ListItem({
            text: "{defectReasonCodeNameList>ReasonCodesName}"
        });
        reasonCodeCompleteDB.attachChange(function() {
            console.log("Inside Attach change of reason code");
            unitDialogLayout.removeAllRows();
            defectCodeDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            if (reasonCodeCompleteDB.getValue() == "FAIL") {
                var reasonCodeData = {};
                reasonCodeData.EntityName = "ReasonCodes";
                reasonCodeData.Condition = [{
                    ColumnName: "Category",
                    Value: "DEFECT"
                }, {
                    ColumnName: "Operations.OperationName",
                    Value: toWorkflowStepDB.getValue()
                }];
                reasonCodeData.OrderBy = [{
                    ColumnName: "ReasonCodesName",
                    Desc: false
                }];
                reasonCodeData.schemaName = schemaPackName;
                reasonCodeData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(reasonCodeData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        var defectCodeDBModel = new sap.ui.model.json.JSONModel();
                        if (data != null && data.length > 0) {
                            defectCodeDBModel.setData({
                                reasonCodeNameList: data
                            });
                            console.log('cols-' + defectCodeDBModel.getJSON());
                            sap.ui.getCore().setModel(defectCodeDBModel, "defectReasonCodeNameList");
                            defectCodeDropBox.bindItems("defectReasonCodeNameList>/reasonCodeNameList", defectReasonCodeTemplate);
                            console.log('values binded');
                        } else {
                            defectCodeDropBox.addItem(new sap.ui.core.ListItem({
                                text: "NA"
                            }));
                        }
                        unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                        unitDialogLayout.createRow(defectCodeLabel, defectCodeDropBox);
                        unitDialogLayout.createRow(saveCompleteReasonCodes);
                    }
                });
            } else {
                defectCodeDropBox.addItem(new sap.ui.core.ListItem({
                    text: "NA"
                }));
                unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                unitDialogLayout.createRow(saveCompleteReasonCodes);
            }
        });
        var saveCompleteReasonCodes = new sap.ui.commons.Button({
            text: "Complete Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                completeUnit();
                unitDialog.close();
            }
        });
        var saveHoldReasonCodes = new sap.ui.commons.Button({
            text: "Hold Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                holdUnit();
                unitDialog.close();
            }
        });
        var saveScrapReasonCodes = new sap.ui.commons.Button({
            text: "Scrap Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                scrapUnit();
                unitDialog.close();
            }
        });
        var saveReleaseReasonCodes = new sap.ui.commons.Button({
            text: "Release Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                releaseUnit();
                unitDialog.close();
            }
        });

        function completeUnitAction() {
            reasonCodeCompleteDB.removeAllItems();
            var jsonCompletionReason = {};
            jsonCompletionReason.EntityName = "WorkflowStep";
            jsonCompletionReason.Condition = [{
                ColumnName: "WorkflowNameParam.WorkflowName",
                Value: toWorkflowDB.getValue()
            }, {
                ColumnName: "SourceName",
                Value: toWorkflowStepDB.getValue()
            }];
            jsonCompletionReason.Projection = {
                RightMiddleReason: true,
                TopCenterReason: true
            };
            jsonCompletionReason.schemaName = schemaPackName;
            jsonCompletionReason.cdsName = cdsName;
            var passFalg = false;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(jsonCompletionReason),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        if (data[0].RightMiddleReason != null && data[0].RightMiddleReason != "") {
                            var targetReason1 = {};
                            targetReason1.EntityName = "WorkflowDetails";
                            targetReason1.Condition = [{
                                ColumnName: "WorkflowName",
                                Value: toWorkflowDB.getValue()
                            }, {
                                ColumnName: "SourceConnectType",
                                Value: "RightMiddle"
                            }, {
                                ColumnName: "SourceOperationName",
                                Value: toWorkflowStepDB.getValue()
                            }];
                            targetReason1.Projection = {
                                TargetOperationName: true
                            };
                            targetReason1.schemaName = schemaPackName;
                            targetReason1.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(targetReason1),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(innerData) {
                                    if (innerData != null && innerData.length > 0 && innerData[0].TargetOperationName != null && innerData[0].TargetOperationName != "") {
                                        reasonCodeCompleteDB.addItem(new sap.ui.core.ListItem({
                                            text: data[0].RightMiddleReason
                                        }));
                                        console.log("Reason code added=" + data[0].RightMiddleReason);
                                        if (data[0].RightMiddleReason == "PASS") {
                                            passFalg = true;
                                        }
                                        unitDialog.setTitle("Reason Code Required");
                                        saveCompleteReasonCodes.setEnabled(true);
                                    }
                                }
                            });
                        }
                        if (data[0].TopCenterReason != null && data[0].TopCenterReason != "") {
                            var targetReason2 = {};
                            targetReason2.EntityName = "WorkflowDetails";
                            targetReason2.Condition = [{
                                ColumnName: "WorkflowName",
                                Value: toWorkflowDB.getValue()
                            }, {
                                ColumnName: "SourceConnectType",
                                Value: "TopCenter"
                            }, {
                                ColumnName: "SourceOperationName",
                                Value: toWorkflowStepDB.getValue()
                            }];
                            targetReason2.Projection = {
                                TargetOperationName: true
                            };
                            targetReason2.schemaName = schemaPackName;
                            targetReason2.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(targetReason2),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(innerData1) {
                                    if (innerData1 != null && innerData1.length > 0 && innerData1[0].TargetOperationName != null && innerData1[0].TargetOperationName != "") {
                                        reasonCodeCompleteDB.addItem(new sap.ui.core.ListItem({
                                            text: data[0].TopCenterReason
                                        }));
                                        console.log("Reason code added=" + data[0].TopCenterReason);
                                        if (passFalg) {
                                            reasonCodeCompleteDB.setValue("PASS");
                                        } else {
                                            reasonCodeCompleteDB.setValue(data[0].TopCenterReason);
                                            try {
                                                reasonCodeCompleteDB.fireChange();
                                            } catch (exception) {
                                                console.log("Ignore this Message=" + exception.message);
                                            }
                                        }
                                        saveCompleteReasonCodes.setEnabled(true);
                                    }
                                },
                            });
                        }
                        unitDialogLayout.removeAllRows();
                        unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                        unitDialogLayout.createRow(saveCompleteReasonCodes);
                    } else {
                        unitDialogLayout.createRow(eSignResponseTV);
                        eSignResponseTV.setText("Complete Reason Codes not avaliable.");
                    }
                    unitDialog.open();
                }
            });
        }

        function completeUnit() {
            var status = unitFromModel.getProperty("Status", selectedRowIndex);
            if (status == "UNIT_STARTED") {
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', unitFromModel.getProperty("UnitStatusKey", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'currentOperationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'completionReason', reasonCodeCompleteDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'defectReason', defectCodeDropBox.getValue());
                aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                // Transaction related parameters
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', toWorkflowDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                console.log("Request Url=" + aUrl1);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(myTxt);
                            refreshFromUnitTable();
                            refreshToUnitTable();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(jqXHR.responseText);
                        }
                    }
                });
            } else {
                nonStdResponseTV.setText("This unit in " + status + " status, So this action not allowed");
            }
        }

        function holdUnitAction() {
            saveHoldReasonCodes.setEnabled(false);
            unitDialogLayout.removeAllRows();
            var reasonCodeData = {};
            reasonCodeData.EntityName = "ReasonCodes";
            reasonCodeData.Condition = [{
                ColumnName: "Category",
                Value: "HOLD"
            }, {
                ColumnName: "Operations.OperationName",
                Value: toWorkflowStepDB.getValue()
            }];
            reasonCodeData.OrderBy = [{
                ColumnName: "ReasonCodesName",
                Desc: false
            }];
            reasonCodeData.schemaName = schemaPackName;
            reasonCodeData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(reasonCodeData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                        reasonCodeComboModel.setData({
                            reasonCodeNameList: data
                        });
                        console.log('cols-' + reasonCodeComboModel.getJSON());
                        sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                        reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                        unitDialogLayout.removeAllRows();
                        unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                        unitDialogLayout.createRow(saveHoldReasonCodes);
                        saveHoldReasonCodes.setEnabled(true);
                        console.log('values binded');
                    } else {
                        unitDialog.setTitle("Reason Code Required");
                        unitDialogLayout.createRow(eSignResponseTV);
                        eSignResponseTV.setText("HOLD Reason Codes not avaliable.");
                    }
                }
            });
            unitDialog.open();
        }

        function holdUnit() {
            var status = unitFromModel.getProperty("Status", selectedRowIndex);
            if (status == "UNIT_STARTED") {
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', unitFromModel.getProperty("UnitStatusKey", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'currentOperationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'holdReleaseReason', reasonCodeDropBox.getValue());
                aUrl1 = addURLParams(aUrl1, 'qty', unitFromModel.getProperty("QtyStarted", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', toWorkflowDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                console.log("Request Url=" + aUrl1);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(myTxt);
                            refreshFromUnitTable();
                            refreshToUnitTable();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(jqXHR.responseText);
                        }
                    }
                });
            } else {
                nonStdResponseTV.setText("This unit in " + status + " status, So this action not allowed");
            }
        }

        function releaseUnitAction() {
            var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
            var reasonCodeData = {};
            reasonCodeData.EntityName = "ReasonCodes";
            reasonCodeData.Condition = [{
                ColumnName: "Category",
                Value: "RELEASE"
            }, {
                ColumnName: "Operations.OperationName",
                Value: toWorkflowStepDB.getValue()
            }];
            reasonCodeData.OrderBy = [{
                ColumnName: "ReasonCodesName",
                Desc: false
            }];
            reasonCodeData.schemaName = schemaPackName;
            reasonCodeData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(reasonCodeData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        reasonCodeComboModel.setData({
                            reasonCodeNameList: data
                        });
                        console.log('cols-' + reasonCodeComboModel.getJSON());
                        sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                        reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                        unitDialogLayout.removeAllRows();
                        unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                        unitDialogLayout.createRow(saveReleaseReasonCodes);
                        console.log('values binded');
                    } else {
                        unitDialog.setTitle("Reason Code Required");
                        unitDialogLayout.createRow(eSignResponseTV);
                        eSignResponseTV.setText("Release Reason Codes not avaliable.");
                    }
                },
            });
            unitDialog.open();
        }

        function releaseUnit() {
            var status = unitFromModel.getProperty("Status", selectedRowIndex);
            if (status == "UNIT_ON_HOLD") {
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', unitFromModel.getProperty("UnitStatusKey", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'currentOperationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'holdReleaseReason', reasonCodeDropBox.getValue());
                aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', toWorkflowDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                console.log("Request Url=" + aUrl1);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(myTxt);
                            refreshFromUnitTable();
                            refreshToUnitTable();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(jqXHR.responseText);
                        }
                    }
                });
            } else {
                nonStdResponseTV.setText("This unit in " + status + " status, So this action not allowed");
            }
        }

        function scrapUnitAction() {
            var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
            var reasonCodeData = {};
            reasonCodeData.EntityName = "ReasonCodes";
            reasonCodeData.Condition = [{
                ColumnName: "Category",
                Value: "SCRAP"
            }, {
                ColumnName: "Operations.OperationName",
                Value: toWorkflowStepDB.getValue()
            }];
            reasonCodeData.OrderBy = [{
                ColumnName: "ReasonCodesName",
                Desc: false
            }];
            reasonCodeData.schemaName = schemaPackName;
            reasonCodeData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(reasonCodeData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        reasonCodeComboModel.setData({
                            reasonCodeNameList: data
                        });
                        console.log('cols-' + reasonCodeComboModel.getJSON());
                        sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                        reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                        unitDialogLayout.removeAllRows();
                        unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                        unitDialogLayout.createRow(saveScrapReasonCodes);
                        unitDialog.open();
                        console.log('values binded');
                    } else {
                        unitDialogLayout.createRow(eSignResponseTV);
                        eSignResponseTV.setText("Scrap Reason Codes not avaliable.");
                    }
                },
            });
        }

        function scrapUnit() {
            var status = unitFromModel.getProperty("Status", selectedRowIndex);
            if (status == "UNIT_STARTED") {
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', unitFromModel.getProperty("UnitStatusKey", selectedRowIndex));
                aUrl1 = addURLParams(aUrl1, 'currentOperationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'scarpReason', reasonCodeDropBox.getValue());
                aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', toWorkflowStepDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', toWorkflowDB.getValue());
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                console.log("Request Url=" + aUrl1);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(myTxt);
                            refreshFromUnitTable();
                            refreshToUnitTable();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            nonStdResponseTV.setText('undefined value from server');
                        } else {
                            nonStdResponseTV.setText(jqXHR.responseText);
                        }
                    }
                });
            } else {
                nonStdResponseTV.setText("This unit in " + status + " status, So this action not allowed");
            }
        }

        function refreshFromUnitTable() {
            nonStdFromUnitTable.clearSelection();
            nonStdFromUnitTable.unbindRows();
            var fromWorkflowStepValue = fromWorkflowStepDB.getValue();
            var fromWorkflowDBValue = fromWorkflowDB.getValue();
            viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Condition = [{
                ColumnName: "Status",
                Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                ConType: "or"
            }];
            viewData.Match = {
                CurrentOperationName: fromWorkflowStepValue,
                WorkFlowName: fromWorkflowDBValue
            };
            viewData.OrderBy = [{
                ColumnName: "UnitKey.UnitKey",
                Desc: false
            }];
            viewData.Projection = UNIT_STATUS_PROJECTION;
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
                    unitFromModel.setData({
                        unitRows: data
                    });
                    nonStdFromUnitTable.setModel(unitFromModel);
                    nonStdFromUnitTable.bindRows("/unitRows");
                },
            });
        }

        function refreshToUnitTable() {
            nonStdToUnitTable.clearSelection();
            nonStdToUnitTable.unbindRows();
            var toWorkflowStepValue = toWorkflowStepDB.getValue();
            var toWorkflowDBValue = toWorkflowDB.getValue();
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Condition = [{
                ColumnName: "Status",
                Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                ConType: "or"
            }];
            viewData.Match = {
                CurrentOperationName: toWorkflowStepValue,
                WorkFlowName: toWorkflowDBValue
            };
            viewData.OrderBy = [{
                ColumnName: "UnitKey.UnitKey",
                Desc: false
            }];
            viewData.Projection = UNIT_STATUS_PROJECTION;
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
                    unitToModel.setData({
                        unitRows: data
                    });
                    nonStdToUnitTable.setModel(unitToModel);
                    nonStdToUnitTable.bindRows("/unitRows");
                },
            });
        }
        return layout;
    }
});