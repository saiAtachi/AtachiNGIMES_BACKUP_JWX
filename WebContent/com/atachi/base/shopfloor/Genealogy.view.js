sap.ui.jsview("com.atachi.base.shopfloor.Genealogy", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Genealogy";
    },
    createContent: function(oController) {
        var consumedCols = {
            "cols": [{
                "ColumnName": "UnitNumber",
                "BindingAttribute": "UnitKey/UnitNumber",
                "width": "130px"
            }, {
                "ColumnName": "BomItemName",
                "BindingAttribute": "BomItemKey/BomItemName",
                "width": "140px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "ConsumedPart/PartName",
                "width": "130px"
            }, {
                "ColumnName": "PartType",
                "BindingAttribute": "ConsumedPart/PartType",
                "width": "130px"
            }, {
                "ColumnName": "PartSerial",
                "BindingAttribute": "PartSerial",
                "width": "130px"
            }, {
                "ColumnName": "WorkflowName",
                "BindingAttribute": "WorkflowKey/WorkflowName",
                "width": "130px"
            }, {
                "ColumnName": "Operation",
                "BindingAttribute": "Operation",
                "width": "130px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "Sequence",
                "width": "100px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "100px"
            }, {
                "ColumnName": "ConsumedQty",
                "BindingAttribute": "ConsumedQty",
                "width": "100px"
            }, ]
        };
        var genealogyLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1250px'
        });
        var unitNumberLabel = new sap.ui.commons.Label({
            text: "Unit Number:"
        });
        var unitNumberTF = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    onChangeUnitNumber();
                } else {
                    lotsvalueData(this.getValue());
                }
            }
        });
        new sap.ui.commons.TextField({
            tooltip: "Unit Number",
            editable: true,
            change: onChangeUnitNumber
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var consumedRecordsDataTable = new sap.ui.table.DataTable({
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        consumedRecordsDataTable.setWidth("1250px");
        oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/UnitNumber");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "UnitNumber"
            }),
            template: oControl,
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "BomItemKey/BomItemName");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "BomItemName"
            }),
            template: oControl,
            width: "140px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ConsumedPart/PartName");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ConsumedPart/PartName"
            }),
            template: oControl,
            width: "130px"
        }));
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PartType"
            }),
            template: new sap.ui.commons.TextView({ width: "150px" }).bindProperty("text", "ConsumedPart/PartType", function(cellValue) {
                this.removeStyleClass('blue');
                if (cellValue == "SUB-COMPONENT" || cellValue == "SEMI-FINISHED") {
                    this.addStyleClass('blue');
                }
                return cellValue;
            }),
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PartSerial");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PartSerial"
            }),
            template: oControl,
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "WorkflowKey/WorkflowName");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WorkflowName"
            }),
            template: oControl,
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Operation");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Operation"
            }),
            template: oControl,
            width: "130px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Sequence");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Sequence"
            }),
            template: oControl,
            width: "100px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "PlannedQty");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "PlannedQty"
            }),
            template: oControl,
            width: "100px"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ConsumedQty");
        consumedRecordsDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "ConsumedQty",
                width: "100px"
            }),
            template: oControl,
        }));
        function onChangeUnitNumber() {
            var unitNumber = unitNumberTF.getValue();
            if (unitNumber != null && unitNumber != "") {
                consumedData(unitNumber);
            } else {
                ServerResponse.setText("Please Enter the Valid Unit Number");
            }
        }

        function consumedData(unitNumber) {
            var conModel = new sap.ui.model.json.JSONModel();
            consumedRecordsDataTable.destroyNoData();
            consumedRecordsDataTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "ConsumptionRecord";
            if (unitNumber != null) viewData.Match = { UnitKey: { UnitNumber: unitNumber } };
            viewData.Projection = { UnitKey: { UnitKey: true, UnitNumber: true }, BomItemKey: { BomItemName: true }, WorkflowKey: { WorkflowName: true }, Operation: true, Sequence: true, PlannedQty: true, ConsumedQty: true, ConsumedPart: { PartName: true, PartType: true, PartRevision: true }, PartSerial: true };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(unitDatavalue) {
                    if (unitDatavalue == null || unitDatavalue == '') {
                        ServerResponse.setText("Please enter consumed unit number");
                        conModel.setData({ contextRows: unitDatavalue });
                        consumedRecordsDataTable.setModel(conModel);
                        consumedRecordsDataTable.bindRows("/contextRows");
                    } else {
                        ServerResponse.setText("");
                        conModel.setData({ contextRows: unitDatavalue });
                        consumedRecordsDataTable.setModel(conModel);
                        consumedRecordsDataTable.bindRows("/contextRows");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function remvoingDuplicates(arr) {
            var tmp = [];
            for (var i = 0; i < arr.length; i++) {
                if (tmp.indexOf(arr[i]) == -1) {
                    tmp.push(arr[i]);
                }
            }
            return tmp;
        }
        var consumptionTable = null;
        consumedRecordsDataTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = consumedRecordsDataTable.getModel();
            var PartType = data.getProperty("ConsumedPart/PartType", selectedRowIndex);
            var PartName = data.getProperty("ConsumedPart/PartName", selectedRowIndex);
            var bomItemName = data.getProperty("BomItemKey/BomItemName", selectedRowIndex);
            var UnitNumber = data.getProperty("UnitKey/UnitNumber", selectedRowIndex);
            var PartSerial = data.getProperty("PartSerial", selectedRowIndex);
            if (PartType == "SUB-COMPONENT" || PartType == "SEMI-FINISHED") {
                if (sap.ui.getCore().byId(PartName) === undefined) {
                    consumptionTable = new sap.ui.table.DataTable(PartName, {
                        title: PartName,
                        visibleRowCount: 5,
                        width: '1250px',
                        selectionMode: sap.ui.table.SelectionMode.Single,
                        editable: true,
                    });
                    var viewData = {};
                    viewData.EntityName = "ConsumptionRecord";
                    viewData.Match = { UnitKey: { UnitNumber: UnitNumber }, UnitKey: { UnitNumber: PartSerial } };
                    viewData.Projection = { UnitKey: { UnitKey: true, UnitNumber: true }, BomItemKey: { BomItemName: true }, WorkflowKey: { WorkflowName: true }, Operation: true, Sequence: true, PlannedQty: true, ConsumedQty: true, ConsumedPart: { PartName: true, PartType: true, PartRevision: true }, PartSerial: true };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(unitDatavalue) {
                            var conexpandModel = new sap.ui.model.json.JSONModel();
                            conexpandModel.setData({ rowvalue: unitDatavalue, consumedCols: consumedCols });
                            consumptionTable.setModel(conexpandModel);
                            consumptionTable.bindAggregation("columns", "/consumedCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindWidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindWidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            consumptionTable.bindRows("/rowvalue");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        }
                    });
                } else {
                    genealogyLayout.removeRow(sap.ui.getCore().byId(PartName));
                    serverResponseDT.removeContent(sap.ui.getCore().byId(PartName));
                    sap.ui.getCore().byId(PartName).destroy();
                }
                serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
                serverResponseDT.setColSpan(6);
                serverResponseDT.addContent(consumptionTable);
                genealogyLayout.createRow(serverResponseDT);
            }
        });
        genealogyLayout.createRow(unitNumberLabel, unitNumberTF);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        genealogyLayout.createRow(serverResponseMLC);
        var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(6);
        serverResponseDT.addContent(consumedRecordsDataTable);
        genealogyLayout.createRow(serverResponseDT);
        return genealogyLayout;
    }
});