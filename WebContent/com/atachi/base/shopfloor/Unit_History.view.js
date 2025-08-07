sap.ui.jsview("com.atachi.base.shopfloor.Unit_History", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Unit_History";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        // creating table for unit history.
        var unitHistoryTable = sap.ui.getCore().byId("UnitHistoryDetails");
        if (unitHistoryTable === undefined) unitHistoryTable = new sap.ui.table.DataTable("UnitHistoryDetails", {
            width: '1060px',
            visibleRowCount: 15,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var unitNumberTF = new sap.ui.commons.TextField().bindProperty("value", "HistoryModel>/UnitNumber");
        var unitNumberTFLabel = new sap.ui.commons.Label({
            text: "Unit Number :"
        });
        var unitModel = new sap.ui.model.json.JSONModel();
        var historyModel = new sap.ui.model.json.JSONModel();
        // this function is use to search unit history.
        var searchHistoryButton = new sap.ui.commons.Button({
            text: "Search History",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                selectedunitNumber = unitNumberTF.getValue();
                console.log("selectedunitNumber-" + selectedunitNumber);
                if (selectedunitNumber != "") {
                    var viewFilterData = {};
                    viewFilterData.Projection = {
                        UnitKey: true
                    };
                    viewFilterData.EntityName = "Unit";
                    viewFilterData.Condition = [{
                        ColumnName: "UnitNumber",
                        Value: selectedunitNumber
                    }];
                    viewFilterData.Projection = {
                        UnitKey: true,
                        OrderItemObj: {
                            OrderItemNumber: true,
                            OrderKey: {
                                OrderNumber: true,
                                PlannedCompletionDate: true
                            }
                        }
                    };
                    viewFilterData.TimeZone = [{
                        ColumnName: "PlannedCompletionDate"
                    }];
                    viewFilterData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                    viewFilterData.schemaName = schemaPackName;
                    viewFilterData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewFilterData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            console.log("data--", data);
                            if (data != null && data.length > 0) {
                                plannedCompletionDateTV.setText(data[0].PlannedCompletionDate.split(" ")[0]);
                                serverResponseTV.setText("");
                                unitKey = data[0].UnitKey;
                                unitModel.setData(data[0]);
                                sap.ui.getCore().setModel(unitModel, "unitModelValue");
                                unitKey = data[0].UnitKey;
                                console.log("unitKey--", data);
                                var viewFilterData = {};
                                viewFilterData.EntityName = "UnitHistory";
                                viewFilterData.Condition = [{
                                    ColumnName: "UnitKey.UnitKey",
                                    Value: unitKey
                                }];
                                viewFilterData.Projection = UNIT_HISTORY_PROJECTION;
                                viewFilterData.TimeZone = [{
                                    ColumnName: "CreationTime"
                                }];
                                viewFilterData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                                viewFilterData.schemaName = schemaPackName;
                                viewFilterData.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(viewFilterData),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(data) {
                                        historyModel.setData({
                                            rows: data
                                        });
                                        unitHistoryTable.setModel(historyModel);
                                        unitHistoryTable.bindRows("/rows");
                                    }
                                });
                            } else {
                                serverResponseTV.setText("Invalid Unit Number.");
                                unitHistoryTable.unbindRows();
                                orderNumberTV.setText("");
                                rderItemNumberTV.setText("");
                                plannedCompletionDateTV.setText("");
                                unitKey = 0;
                            }
                        }
                    });
                } else {
                    serverResponseTV.setText("Please Enter Unit Number.");
                }
            }
        });
        // creating text field for order number.
        var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/OrderItemObj/OrderKey/OrderNumber");
        var orderNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Number :"
        });
        // creating text field for planned completion date.
        var plannedCompletionDateTV = new sap.ui.commons.TextView() //;.bindProperty("text", "unitModelValue>/OrderItemObj/OrderKey/PlannedCompletionDate");
        var plannedCompletionDateTVLabel = new sap.ui.commons.Label({
            text: "Planned Completion Date :"
        });
        // creating text field for order item number.
        var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text", "unitModelValue>/OrderItemObj/OrderItemNumber");;
        var rderItemNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Item Number :"
        });
        var serverResponseTV = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        unitHistoryTable.removeAllColumns();
        var oControl = new sap.ui.commons.TextView().bindProperty("text", "CreationTime");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Creation Time"
            }),
            template: oControl,
            sortProperty: "CreationTime",
            filterProperty: "CreationTime"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Transactions/EquipmentName");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Equipment Name"
            }),
            template: oControl,
            sortProperty: "Transactions/EquipmentName",
            filterProperty: "Transactions/EquipmentName"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Transactions/ProductionLine");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Production Line"
            }),
            template: oControl,
            sortProperty: "Transactions/ProductionLine",
            filterProperty: "Transactions/ProductionLine"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Status");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Unit Status"
            }),
            template: oControl,
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "CurrentOperationName");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Operation Name"
            }),
            template: oControl,
            sortProperty: "CurrentOperationName",
            filterProperty: "CurrentOperationName"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "QtyCreated");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "QtyCreated"
            }),
            template: oControl,
            sortProperty: "QtyCreated",
            filterProperty: "QtyCreated"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "QtyStarted");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "QtyStarted"
            }),
            template: oControl,
            sortProperty: "QtyStarted",
            filterProperty: "QtyStarted"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "QtyCompleted");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "QtyCompleted"
            }),
            template: oControl,
            sortProperty: "QtyCompleted",
            filterProperty: "QtyCompleted"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Transactions/EmployeeId");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Operator Name"
            }),
            template: oControl,
            sortProperty: "Transactions/EmployeeId",
            filterProperty: "Transactions/EmployeeId"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ESignature");
        unitHistoryTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ESignature"
            }),
            template: oControl,
            sortProperty: "ESignature",
            filterProperty: "ESignature"
        }));
        unitHistoryTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var status = unitModel.getProperty("Status", selectedRowIndex);
            console.log("status=", status);
        });
        clearallFields();

        function clearallFields() {
            orderNumberTV.setText("");
            rderItemNumberTV.setText("");
            plannedCompletionDateTV.setText("");
            serverResponseTV.setText("");
            unitHistoryTable.destroyNoData();
            unitHistoryTable.clearSelection();
            historyModel.setData("");
            sap.ui.getCore().setModel(historyModel, "unitModelValue");
            unitModel.setData("");
            sap.ui.getCore().setModel(unitModel, "unitModelValue");
            unitHistoryTable.setModel(historyModel);
        }
        layout.createRow(unitNumberTFLabel, unitNumberTF, searchHistoryButton);
        layout.createRow(orderNumberTVLabel, orderNumberTV, rderItemNumberTVLabel, rderItemNumberTV, plannedCompletionDateTVLabel, plannedCompletionDateTV);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponseTV);
        layout.createRow(serverResponseMLC);
        var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitStatusCellMLC.setColSpan(10);
        unitStatusCellMLC.addContent(unitHistoryTable);
        layout.createRow(unitStatusCellMLC);
        return layout;
    }
});