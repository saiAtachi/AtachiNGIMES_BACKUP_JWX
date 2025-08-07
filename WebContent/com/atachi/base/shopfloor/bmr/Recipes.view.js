sap.ui.jsview("com.atachi.base.shopfloor.bmr.Recipes", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Recipes";
    },
    createContent: function(oController) {
        var recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        workRecipesObjects = [];
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
        });
        var Quantity = null;
        var bomItemCols = {
            "cols": [{
                "ColumnName": "BomItemName",
                "BindingAttribute": "BomItemName",
                "width": "100px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "100px"
            }, {
                "ColumnName": "Level",
                "BindingAttribute": "Level",
                "width": "70px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "Sequence",
                "width": "70px"
            }]
        };
        var consumptionPlanTable = new sap.ui.table.DataTable({
            //title : "Bill Of Materials(Quantity/100Kg)",
            width: '1070px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            navigationMode: sap.ui.table.NavigationMode.Scrollbar,
            editable: true,
        });
        if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
            Quantity = ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
        }
        //consumptionPlanTable.setTitle("Bill Of Materials(Quantity/"+Quantity+"Kg");
        //console.log("BMR_UNIT_NUMBER"+BMR_UNIT_NUMBER);
        var bomData = {};
        bomData.EntityName = "Unit";
        bomData.Condition = [{
            ColumnName: "UnitNumber",
            Value: BMR_UNIT_NUMBER
        }];
        bomData.Projection = {
            OrderItemObj: {
                BomKey: {
                    BomName: true,
                    BomRevision: true
                }
            }
        };
        bomData.schemaName = schemaPackName;
        bomData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(bomData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data.length > 0) {
                    refreshBomItems(data, parseInt(Quantity));
                } else {}
            }
        });

        function refreshBomItems(data, batchQuantity) {
            var viewData = {};
            var bomData = {};
            bomData.EntityName = "BomItem";
            bomData.Condition = [{
                ColumnName: "BomKey.BomName",
                Value: data[0].OrderItemObj.BomKey.BomName
            }, {
                ColumnName: "BomKey.BomRevision",
                Value: parseInt(data[0].OrderItemObj.BomKey.BomRevision)
            }];
            bomData.Projection = {
                BomItemName: true,
                Sequence: true,
                Level: true,
                PlannedQty: true,
            };
            bomData.schemaName = schemaPackName;
            bomData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(bomData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    if (Data != null && Data.length > 0) {
                        bomflag = true;
                        if (batchQuantity != undefined) {
                            for (var index = 0; index < Data.length; index++) {
                                var eachObj = Data[index];
                                if (eachObj.PlannedQty != undefined && eachObj.PlannedQty != null) {
                                    Data[index].PlannedQty = (eachObj.PlannedQty / 100) * batchQuantity;
                                }
                            }
                        }
                    } else {
                        bomflag = false;
                    }
                    var consumptionoModel = new sap.ui.model.json.JSONModel();
                    consumptionoModel.setData({
                        rows: Data,
                        bomItemCols: bomItemCols
                    });
                    workRecipesObjects = [];
                    var printRecipes = {};
                    printRecipes.colums = bomItemCols;
                    printRecipes.rows = Data;
                    workRecipesObjects[workRecipesObjects.length] = printRecipes;
                    consumptionPlanTable.setModel(consumptionoModel);
                    consumptionPlanTable.bindAggregation("columns", "/bomItemCols/cols", function(sId, oContext) {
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
                    consumptionPlanTable.bindRows("/rows");
                }
            });
        }
        recipesMLC.removeAllContent();
        recipesMLC.setColSpan(8);
        recipesMLC.addContent(consumptionPlanTable);
        layout.createRow(consumptionPlanTable);
        return layout;
    }
});
sap.ui.jsview("com.atachi.base.shopfloor.bmr.Recipes", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Recipes";
    },
    createContent: function(oController) {
        var recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        workRecipesObjects = [];
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
        });
        var Quantity = null;
        var bomItemCols = {
            "cols": [{
                "ColumnName": "BomItemName",
                "BindingAttribute": "BomItemName",
                "width": "100px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "100px"
            }, {
                "ColumnName": "Level",
                "BindingAttribute": "Level",
                "width": "70px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "Sequence",
                "width": "70px"
            }]
        };
        var consumptionPlanTable = new sap.ui.table.DataTable({
            //title : "Bill Of Materials(Quantity/100Kg)",
            width: '1070px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            navigationMode: sap.ui.table.NavigationMode.Scrollbar,
            editable: true,
        });
        if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
            Quantity = ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
        }
        //consumptionPlanTable.setTitle("Bill Of Materials(Quantity/"+Quantity+"Kg");
        //console.log("BMR_UNIT_NUMBER"+BMR_UNIT_NUMBER);
        var bomData = {};
        bomData.EntityName = "Unit";
        bomData.Condition = [{
            ColumnName: "UnitNumber",
            Value: BMR_UNIT_NUMBER
        }];
        bomData.Projection = {
            OrderItemObj: {
                BomKey: {
                    BomName: true,
                    BomRevision: true
                }
            }
        };
        bomData.schemaName = schemaPackName;
        bomData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(bomData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data.length > 0) {
                    refreshBomItems(data, parseInt(Quantity));
                } else {}
            }
        });

        function refreshBomItems(data, batchQuantity) {
            var viewData = {};
            var bomData = {};
            bomData.EntityName = "BomItem";
            bomData.Condition = [{
                ColumnName: "BomKey.BomName",
                Value: data[0].OrderItemObj.BomKey.BomName
            }, {
                ColumnName: "BomKey.BomRevision",
                Value: parseInt(data[0].OrderItemObj.BomKey.BomRevision)
            }];
            bomData.Projection = {
                BomItemName: true,
                Sequence: true,
                Level: true,
                PlannedQty: true,
            };
            bomData.schemaName = schemaPackName;
            bomData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(bomData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    if (Data != null && Data.length > 0) {
                        bomflag = true;
                        if (batchQuantity != undefined) {
                            for (var index = 0; index < Data.length; index++) {
                                var eachObj = Data[index];
                                if (eachObj.PlannedQty != undefined && eachObj.PlannedQty != null) {
                                    Data[index].PlannedQty = (eachObj.PlannedQty / 100) * batchQuantity;
                                }
                            }
                        }
                    } else {
                        bomflag = false;
                    }
                    var consumptionoModel = new sap.ui.model.json.JSONModel();
                    consumptionoModel.setData({
                        rows: Data,
                        bomItemCols: bomItemCols
                    });
                    workRecipesObjects = [];
                    var printRecipes = {};
                    printRecipes.colums = bomItemCols;
                    printRecipes.rows = Data;
                    workRecipesObjects[workRecipesObjects.length] = printRecipes;
                    consumptionPlanTable.setModel(consumptionoModel);
                    consumptionPlanTable.bindAggregation("columns", "/bomItemCols/cols", function(sId, oContext) {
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
                    consumptionPlanTable.bindRows("/rows");
                }
            });
        }
        recipesMLC.removeAllContent();
        recipesMLC.setColSpan(8);
        recipesMLC.addContent(consumptionPlanTable);
        layout.createRow(consumptionPlanTable);
        return layout;
    }
});