sap.ui.jsview("com.atachi.base.shopfloor.bmr.Weighing and Dispensing", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Weighing and Dispensing";
    },
    createContent: function(oController) {
        console.log('Screen Weighing and Dispensing.view');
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
        arraybatch = [];
        weighingCols = {
            "cols": [{
                "ColumnName": "PartName",
                "BindingAttribute": "PartKey/PartName",
                "width": "140px"
            }, {
                "ColumnName": "IngredientName",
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
        var weighingTable = new sap.ui.table.DataTable({
            title: "Weighing Table",
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        onitDataLoad();

        function onitDataLoad() {
            var flag = true;
            var weighingModel = new sap.ui.model.json.JSONModel();
            var equiLoad = {};
            equiLoad.EntityName = "Weighing";
            equiLoad.Projection = WEIGHING_PROJECTION;
            equiLoad.Condition = [{
                ColumnName: "BatchNo",
                Value: BMR_UNIT_NUMBER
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
                    weighingModel.setData({
                        rowvalue: equip,
                        weighingCols: weighingCols
                    });
                    weighingObjects = [];
                    var printWeighing = {};
                    printWeighing.colums = weighingCols;
                    printWeighing.rows = equip;
                    weighingObjects[weighingObjects.length] = printWeighing;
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
                    if (equip.length > 0) {
                        for (var index = 0; index < equip.length; index++) {
                            if (equip[index].Status == "ISSUED") {
                                continue;
                            } else {
                                flag = false;
                                break;
                            }
                        }
                    } else {
                        flag = false;
                    }
                    if (flag) {
                        weighingPanel.removeStyleClass("bmrDataNotOk");
                        weighingPanel.addStyleClass("bmrDataOk");
                    } else {
                        weighingPanel.removeStyleClass("bmrDataOk");
                        weighingPanel.addStyleClass("bmrDataNotOk");
                    }
                }
            });
        }
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(weighingTable);
        layoutUnit.createRow(selectedListBoxMLC1);
        return layoutUnit;
    }
});