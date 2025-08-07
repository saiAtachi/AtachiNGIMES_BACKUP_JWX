sap.ui.jsview("com.atachi.base.shopfloor.bmrReport.Weighing and Dispensing", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmrReport.Weighing and Dispensing";
    },
    createContent: function(oController) {
        weighingObjects = [];
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            height: '300px'
        });
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 4,
            widths: ['160px', '160px', '200px', '160px', '160px', '160px']
        });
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
        var MaterialIssuedTable = new sap.ui.table.DataTable({
            title: "Weighing Table",
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            navigationMode: sap.ui.table.NavigationMode.Scrollbar,
            editable: true
        });
        var materialIssuedModel = new sap.ui.model.json.JSONModel();
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // To get the Plan Order Number against the Batch No
        //ponodataLoad();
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
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    var POOrderNumber = ''
                    var viewData = {};
                    console.log('ponodataLoadonitDataLoad:', planordernumber.length)
                    if (planordernumber.length > 0) POOrderNumber = planordernumber[0].PlannedOrderNumber.PlanOrderNumber;
                    console.log('planordernumber:', POOrderNumber)
                    viewData.EntityName = "Weighing";
                    viewData.Limit = 500;
                    if (POOrderNumber != null && POOrderNumber != undefined && POOrderNumber != '') {
                        viewData.Condition = [{
                            ColumnName: "PlanOrder",
                            Value: POOrderNumber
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
                                MaterialIssuedTable.bindRows("");
                            }
                        }
                    });
                }
            });
        }
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(MaterialIssuedTable);
        layoutUnit.createRow(selectedListBoxMLC1);
        return layoutUnit;
    }
});