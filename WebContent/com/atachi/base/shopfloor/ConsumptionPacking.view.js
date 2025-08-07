sap.ui.jsview("com.atachi.base.shopfloor.ConsumptionPacking", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ConsumptionPacking";
    },
    createContent: function(oController) {
        var fgPlanOrder = '';
        var consumedCols = {
            "cols": [{
                    "ColumnName": "Batch Number",
                    "BindingAttribute": "UnitKey",
                    "width": "130px"
                }, {
                    "ColumnName": "PBom Name",
                    "BindingAttribute": "PbomName",
                    "width": "130px"
                }, {
                    "ColumnName": "Plane MaterialName",
                    "BindingAttribute": "PMaterialName",
                    "width": "140px"
                }, {
                    "ColumnName": "PlanBatchNumber",
                    "BindingAttribute": "PlanBatchNumber",
                    "width": "130px"
                }, {
                    "ColumnName": "ConsumedQty",
                    "BindingAttribute": "ConsumedQty",
                    "width": "130px"
                }, {
                    "ColumnName": "ConsumedPackingQty",
                    "BindingAttribute": "ConsumedPackMtlQty",
                    "width": "130px"
                }, {
                    "ColumnName": "PlannedQty",
                    "BindingAttribute": "PlannedQty",
                    "width": "130px"
                },
                /*{
                	"ColumnName" : "WorkFlowStep",
                	"BindingAttribute" : "WorkFlowStep","width": "130px"
                },*/
                {
                    "ColumnName": "ConsumptionTime",
                    "BindingAttribute": "ConsumptionTime",
                    "width": "100px"
                }, {
                    "ColumnName": "UserName",
                    "BindingAttribute": "UserName",
                    "width": "100px"
                }
            ]
        };
        var conumptionplans = {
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
                "BindingAttribute": "PartKey/PartName",
                "width": "130px"
            }, {
                "ColumnName": "PartType",
                "BindingAttribute": "PartKey/PartType",
                "width": "130px"
            }, {
                "ColumnName": "WorkflowName",
                "BindingAttribute": "BomItemKey/WorkflowKey/WorkflowName",
                "width": "130px"
            }, {
                "ColumnName": "WorkFlowStep",
                "BindingAttribute": "BomItemKey/WorkflowStepKey/SourceName",
                "width": "130px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "BomItemKey/Sequence",
                "width": "100px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "100px"
            }, {
                "ColumnName": "ConsumedQty",
                "BindingAttribute": "ConsumedQty",
                "width": "100px"
            }, {
                "ColumnName": "Operation",
                "BindingAttribute": "Operation",
                "width": "100px"
            }, {
                "ColumnName": "User Name",
                "BindingAttribute": "UserName",
                "width": "100px"
            }, ]
        };
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            /*columns : 8,
            widths : [ '100px', '100px', '100px', '100px', '100px','100px', '100px', '100px' ]*/
        });
        var oItemTemplate1 = new sap.ui.core.ListItem();
        oItemTemplate1.bindProperty("text", "partType");
        var batchNumberLabel = new sap.ui.commons.Label({
            text: "Batch Number:"
        });
        var batchNumberTF = new sap.ui.commons.DropdownBox({
            change: FGCall
        });
        var pbomNameLabel = new sap.ui.commons.Label({
            text: "PBom Name:"
        });
        var packingMaterialLabel = new sap.ui.commons.Label({
            text: "Packing Material:"
        });
        var packingMaterialTF = new sap.ui.commons.DropdownBox({
            tooltip: "Packing Material",
            editable: true,
            change: function() {
                //packingMaterialTF.removeAllItems();  	 
                var viewData = {};
                viewData.EntityName = "PackingMaster";
                viewData.Condition = [{
                    ColumnName: "PackingMaterialNumber",
                    Value: packingMaterialTF.getValue()
                }, {
                    ColumnName: "QCStatus",
                    Value: "Received"
                }];
                viewData.Projection = {
                    RemainingQuantity: true
                };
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
                        if (data != null && data.length > 0) {
                            console.log('data in new func', data);
                            /*for (var i = 0; i < data.length; i++){
                            packingMaterialTF.addItem(new sap.ui.core.ListItem(
                            		{
                            			text : data[i].PartKey.PackingMaterialName  
                            					
                            		}));
                            }*/
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    }
                });
            }
        });
        var secondaryPackingLabel = new sap.ui.commons.Label({
            text: "Secondary Packing Material:"
        });
        var secPackingMaterialTF = new sap.ui.commons.DropdownBox({
            tooltip: "Secondary Packing Material",
            editable: true,
            change: function() {
                //packingMaterialTF.removeAllItems();  	 
                var viewData = {};
                viewData.EntityName = "PackingMaster";
                viewData.Condition = [{
                    ColumnName: "PackingMaterialNumber",
                    Value: secPackingMaterialTF.getValue()
                }, {
                    ColumnName: "QCStatus",
                    Value: "Received"
                }];
                viewData.Projection = {
                    RemainingQuantity: true
                };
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
                        if (data != null && data.length > 0) {
                            console.log('data in new func', data);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    }
                });
            }
        });
        var totalQuantity = null;
        var totalConsumedQuantity = null;
        var pbomNameTF = new sap.ui.commons.DropdownBox({
            change: function() {
                packingMaterialTF.removeAllItems();
                secPackingMaterialTF.removeAllItems();
                var viewData = {};
                viewData.EntityName = "PbomItem";
                viewData.Condition = [{
                    ColumnName: "PbomItemName",
                    Value: pbomNameTF.getValue()
                }];
                viewData.Projection = {
                    PartKey: true,
                    SecondaryPartKey: true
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
                        if (data != null && data.length > 0) {
                            for (var i = 0; i < data.length; i++) {
                                packingMaterialTF.addItem(new sap.ui.core.ListItem({
                                    text: data[i].PartKey.PackingMaterialName
                                }));
                                secPackingMaterialTF.addItem(new sap.ui.core.ListItem({
                                    text: data[i].SecondaryPartKey.SecondaryPackingMaterialName
                                }));
                            }
                        }
                        getPlanOrder(PlanedBatchNumberTF.getValue());
                        //remainedPackQTY();
                    }
                });
            }
        });
        var partSeriallbl = new sap.ui.commons.Label({
            text: "Plan Batch Number:"
        });
        var PlanedBatchNumberTF = new sap.ui.commons.TextField({
            tooltip: "Part Serial",
            editable: false,
            change: function() {
                this.setValueState(sap.ui.core.ValueState.Error);
                if (this.getValue().length > ValidationLimits.ATA_167_PART_SERIAL_LENGTH) {
                    mbox("ERROR", "Part Serial", ValidationMessages.ATA_0092_PART_SERIAL_ITEM_ERROR);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var actualQTYLabel = new sap.ui.commons.Label({
            text: "Actual FG Quantity:"
        });
        var actualQTYTF = new sap.ui.commons.TextField({
            tooltip: "Actual Quantity",
            editable: false
        });
        var remainedFGQTYLabel = new sap.ui.commons.Label({
            text: "Remained FG Quantity:"
        });
        var remainedFGQTYTF = new sap.ui.commons.TextField({
            tooltip: "Remained FG Quantity",
            editable: false
        });
        var remainedPackQTYLabel = new sap.ui.commons.Label({
            text: "Remained Packing Quantity:"
        });
        var remainedPackQTYTF = new sap.ui.commons.TextField({
            tooltip: "Remained Packing Quantity",
            editable: false
        });
        var remainedSecPackQTYLabel = new sap.ui.commons.Label({
            text: "Remained Sec Packing QTY:"
        });
        var remainedSecPackQTYTF = new sap.ui.commons.TextField({
            tooltip: "Remained Sec Packing QTY",
            editable: false
        });
        var ConsumeQuantityLabel = new sap.ui.commons.Label({
            text: "Consume FG Quantity:"
        });
        var ConsumeQuantityTF = new sap.ui.commons.TextField({
            tooltip: "Quantity",
            editable: true
        });
        var ConsumePackingLabel = new sap.ui.commons.Label({
            text: "Consume Packing Quantity:"
        });
        var ConsumePackingTF = new sap.ui.commons.TextField({
            tooltip: "PackingQuantity",
            editable: true
        });
        var ConsumeSecondaryPackingLabel = new sap.ui.commons.Label({
            text: "Consume SecPacking Quantity:"
        });
        var ConsumeSecondaryPackingTF = new sap.ui.commons.TextField({
            tooltip: "SecPackingQuantity",
            editable: true
        });
        var uom = new sap.ui.commons.Label();
        var conumeButton = new sap.ui.commons.Button({
            text: "Consume",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: consumeData
        });
        var unitTemplate = new sap.ui.core.ListItem({
            text: "{unitModel>UnitKey}"
        });
        var consumptionStatusDataTable = new sap.ui.table.DataTable({
            title: "Consumption Plans",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        //batchNumberTF.attachChange(function(){onChangeUnitNumber();});
        consumptionStatusDataTable.removeAllColumns();
        var unitStatusDataTable = new sap.ui.table.DataTable({
            title: "Consumed Packing Reports",
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        onitBatchLoad();

        function onitBatchLoad() {
            var onChangeLoad = {};
            onChangeLoad.EntityName = "FinishedGoodStore";
            onChangeLoad.Condition = [{
                ColumnName: "ProductStatus",
                Value: "AUTHORIZED"
            }]
            onChangeLoad.Projection = {
                BatchNumber: true,
                ApprovedQuantity: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        for (var i = 0; i < data.length; i++) {
                            batchNumberTF.addItem(new sap.ui.core.ListItem({
                                text: data[i].BatchNumber
                            }));
                        }
                    }
                    try {
                        batchNumberTF.fireChange();
                    } catch (exception) {}
                }
            });
        }
        unitStatusDataTable.removeAllColumns();
        var serverResponseTV = sap.ui.getCore().byId("serverResponseTV");
        if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("serverResponseTV", {
            tooltip: "Results"
        });
        serverResponseTV.setText("");
        var serverResponseTV1 = sap.ui.getCore().byId("serverResponseTV1");
        if (serverResponseTV1 === undefined) serverResponseTV1 = new sap.ui.commons.TextView("serverResponseTV1", {
            tooltip: "BomItem Results"
        });
        serverResponseTV1.setText("");
        // this function is use to clear all fields.
        function clearAllfields() {
            serverResponseTV.setText("");
            //ConsumeQuantityTF.setEditable(false);
            ConsumeQuantityTF.setValue("");
            ConsumePackingTF.setValue("");
            ConsumeSecondaryPackingTF.setValue("");
            unitStatusDataTable.destroyNoData();
            unitStatusDataTable.clearSelection();
            consumptionStatusDataTable.destroyNoData();
            consumptionStatusDataTable.clearSelection();
            pbomNameTF.removeAllItems();
            PlanedBatchNumberTF.setValue("");
            packingMaterialTF.setValue("");
            secPackingMaterialTF.setValue("");
            uom.setText("");
            batchNumberTF.setValue("");
            //pbomNameTF.setValue("");
            //packingMaterialTF.setValue("");
            //PlanedBatchNumberTF.setValue("");
            //ConsumeQuantityTF.setValue("");
            remainedPackQTYTF.setValue("");
            actualQTYTF.setValue("");
            ConsumePackingTF.setValue("");
            //secPackingMaterialTF.setValue("");
            remainedFGQTYTF.setValue("");
            ConsumeSecondaryPackingTF.setValue("");
            remainedSecPackQTYTF.setValue("");
        }
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "PbomItem";
        oAttributeMapData_part.Projection = {
            PbomItemName: true,
            PartKey: true
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data != null && data.length > 0) {
                    console.log("data", data);
                    for (var i = 0; i < data.length; i++) {
                        pbomNameTF.addItem(new sap.ui.core.ListItem({
                            text: data[i].PbomItemName
                        }));
                    }
                }
                try {
                    pbomNameTF.fireChange();
                } catch (exception) {}
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                else serverResponseTV.setText("Invalid Service Name");
            },
        });
        var UNIT_STATUS_PROJECTION = {
            UnitKey: {
                OrderItemObj: {
                    OrderKey: {
                        OrderNumber: true,
                    }
                }
            }
        };

        function FGCall() {
            var unitNo = batchNumberTF.getValue();
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNo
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
                    if (data != null && data.length > 0) {
                        console.log("Data", data);
                        var orderNumber = data[0].UnitKey.OrderItemObj.OrderKey.OrderNumber;
                        console.log("orderNumber", orderNumber);
                        PlanedBatchNumberTF.setValue(orderNumber);
                        getPlanOrder(orderNumber);
                        BacthQTY();
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                },
            });
        }
        var FinishedGoodKeyId = null;

        function BacthQTY() {
            var onChangeLoad = {};
            onChangeLoad.EntityName = "FinishedGoodStore";
            onChangeLoad.Condition = [{
                ColumnName: "BatchNumber",
                Value: batchNumberTF.getValue()
            }]
            onChangeLoad.Projection = {
                FinishedGoodKey: true,
                ApprovedQuantity: true,
                ConsumedQuantity: true,
                TotalQuantity: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        actualQTYTF.setValue(data[0].ApprovedQuantity);
                        FinishedGoodKeyId = data[0].FinishedGoodKey;
                        totalConsumedQuantity = data[0].ConsumedQuantity;
                        remainedFGQTYTF.setValue(data[0].TotalQuantity);
                        totalQuantity = data[0].TotalQuantity;
                        console.log('totalQuantity in Batch QTY', totalQuantity);
                        console.log("FinishedGoodKeyId", FinishedGoodKeyId);
                        console.log("ConsumedQuantity FinishedGoodKeyId", totalConsumedQuantity);
                    }
                }
            });
            getPlanOrder(PlanedBatchNumberTF.getValue());
            //remainedPackQTY();
        }
        clearAllfields();
        //consumptionStatusData();
        function onChangePBomName() {
            var pbomName = pbomNameTF.getValue();
            var oAttributeMapData_part = {};
            oAttributeMapData_part.EntityName = "PbomItem";
            oAttributeMapData_part.Condition = {
                ColumnName: "PbomKey.PbomName",
                Value: pbomName
            };
            oAttributeMapData_part.schemaName = schemaPackName;
            oAttributeMapData_part.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData_part),
                dataType: "json",
                success: function(data) {
                    if (data != null && data.length > 0) {
                        console.log("data", data);
                        for (var i = 0; i < data.length; i++) {
                            packingMaterialTF.addItem(new sap.ui.core.ListItem({
                                text: data[i].PartKey.PackingMaterialName
                            }));
                            secPackingMaterialTF.addItem(new sap.ui.core.ListItem({
                                text: data[i].SecondaryPartKey.SecondaryPackingMaterialName
                            }));
                        }
                    }
                    getPlanOrder(PlanedBatchNumberTF.getValue());
                    //remainedPackQTY();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                },
            });
        }

        function getPlanOrder(orderNumber) {
            console.log('getPlanOrder: ', orderNumber);
            fgPlanOrder = '';
            var onChangeLoad = {};
            onChangeLoad.EntityName = "WorkOrderApprovalStatus";
            onChangeLoad.Condition = [{
                ColumnName: "OrderNumber",
                Value: orderNumber
            }]
            onChangeLoad.Projection = {
                PlannedOrderNumber: {
                    PlanOrderNumber: true
                }
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        /*actualQTYTF.setValue(data[0].ApprovedQuantity);
                        FinishedGoodKeyId = data[0].FinishedGoodKey;
                        totalConsumedQuantity  = data[0].ConsumedQuantity;
                        remainedFGQTYTF.setValue(data[0].TotalQuantity);
                        totalQuantity = data[0].TotalQuantity;*/
                        console.log(' call data[0].PlannedOrderNumber.PlanOrderNumber', data[0].PlannedOrderNumber.PlanOrderNumber);
                        fgPlanOrder = data[0].PlannedOrderNumber.PlanOrderNumber;
                        // -----
                        console.log('In side remainedPackQTY fgPlanOrder: ', fgPlanOrder);
                        console.log('In side remainedPackQTY packingMaterialTF.getValue(): ', packingMaterialTF.getValue());
                        var viewData = {};
                        viewData.EntityName = "PackWeighing";
                        viewData.Condition = [{
                            ColumnName: "PartKey.PackingMaterialName",
                            Value: packingMaterialTF.getValue()
                        }, {
                            ColumnName: "PlanOrder",
                            Value: fgPlanOrder
                        }, {
                            ColumnName: "Status",
                            Value: "RESERVED"
                        }];
                        viewData.Projection = {
                            ActualWeight: true
                        };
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
                                if (data != null && data.length > 0) {
                                    console.log('fgPlanOrder', fgPlanOrder);
                                    console.log('fgPlanOrder data in new func', data);
                                    if (data.length > 0) {
                                        remainedPackQTYTF.setValue(data[0].ActualWeight);
                                    }
                                } else {
                                    remainedPackQTYTF.setValue('0');
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                else ServerResponse.setText("Invalid Service Name");
                            }
                        });
                        // --------
                        // getting Remained secondary quantity - start
                        console.log('In side remainedSecPackQTY secPackingMaterialTF.getValue(): ', secPackingMaterialTF.getValue());
                        var viewData = {};
                        viewData.EntityName = "PackingMaster";
                        viewData.Condition = [{
                            ColumnName: "PackingMaterialNumber",
                            Value: secPackingMaterialTF.getValue()
                        }, {
                            ColumnName: "QCStatus",
                            Value: "Received"
                        }];
                        viewData.Projection = {
                            RemainingQuantity: true
                        };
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
                                if (data != null && data.length > 0) {
                                    /*console.log('fgPlanOrder',fgPlanOrder);
                                    console.log('fgPlanOrder data in new func',data);*/
                                    if (data.length > 0) {
                                        remainedSecPackQTYTF.setValue(data[0].RemainingQuantity);
                                    }
                                } else {
                                    remainedSecPackQTYTF.setValue('0');
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                else ServerResponse.setText("Invalid Service Name");
                            }
                        });
                        // getting Remained secondary quantity - end
                    }
                }
            });
        }

        function remainedPackQTY() {
            // temp
            console.log('In side remainedPackQTY fgPlanOrder: ', fgPlanOrder);
            console.log('In side remainedPackQTY packingMaterialTF.getValue(): ', packingMaterialTF.getValue());
            var viewData = {};
            viewData.EntityName = "PackWeighing";
            viewData.Condition = [{
                ColumnName: "PartKey.PackingMaterialName",
                Value: packingMaterialTF.getValue()
            }, {
                ColumnName: "PlanOrder",
                Value: fgPlanOrder
            }, {
                ColumnName: "Status",
                Value: "RESERVED"
            }];
            viewData.Projection = {
                ActualWeight: true
            };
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
                    if (data != null && data.length > 0) {
                        console.log('fgPlanOrder', fgPlanOrder);
                        console.log('fgPlanOrder data in new func', data);
                        if (data.length > 0) {
                            remainedPackQTYTF.setValue(data[0].ActualWeight);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            // temp -- end
        }

        function remainedSecPackQTY() {
            // temp
            //console.log('In side remainedSecPackQTY fgPlanOrder: ',fgPlanOrder); 
            console.log('In side remainedSecPackQTY secPackingMaterialTF.getValue(): ', secPackingMaterialTF.getValue());
            var viewData = {};
            viewData.EntityName = "PackingMaster";
            viewData.Condition = [{
                ColumnName: "PackingMaterialNumber",
                Value: secPackingMaterialTF.getValue()
            }, {
                ColumnName: "QCStatus",
                Value: "Received"
            }];
            viewData.Projection = {
                RemainingQuantity: true
            };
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
                    if (data != null && data.length > 0) {
                        /*console.log('fgPlanOrder',fgPlanOrder);
                        console.log('fgPlanOrder data in new func',data);*/
                        if (data.length > 0) {
                            remainedSecPackQTYTF.setValue(data[0].RemainingQuantity);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            // temp -- end
        }
        // this function is use to consume data.
        function consumeData() {
            if (validate()) {
                console.log("1", totalQuantity, 'totalConsumedQuantity', totalConsumedQuantity);
                console.log("2", totalQuantity, 'totalConsumedQuantity: ', totalConsumedQuantity);
                if (batchNumberTF.getValue() != null && pbomNameTF.getValue() != null && ConsumeQuantityTF.getValue() != null && ConsumePackingTF.getValue() != null && batchNumberTF.getValue() != "" && pbomNameTF.getValue() != "" && ConsumeQuantityTF.getValue() != "" && ConsumePackingTF.getValue() != "" && ConsumeQuantityTF.getValue() != 0 && ConsumePackingTF.getValue() != 0 && ConsumeQuantityTF.getValue() >= 0 && ConsumePackingTF.getValue() >= 0 && ConsumePackingTF.getValue() != null && ConsumeSecondaryPackingTF.getValue() != "" && ConsumeSecondaryPackingTF.getValue() != 0 && ConsumeSecondaryPackingTF.getValue() >= 0) {
                    console.log("ConsumeQuantityTF-", ConsumeQuantityTF.getValue());
                    console.log("ConsumePackingTF-", ConsumePackingTF.getValue());
                    console.log("actualQTYTF-", actualQTYTF.getValue());
                    console.log("totalQuantity-", totalQuantity);
                    if (parseFloat(ConsumeQuantityTF.getValue()) <= parseFloat(actualQTYTF.getValue())) {
                        var temp = parseInt(totalQuantity);
                        console.log('temp val', temp);
                        var tempconsumd = parseInt(ConsumeQuantityTF.getValue());
                        if (temp > 0) {
                            console.log("if part");
                            if (temp > 0 && (parseInt(totalConsumedQuantity) <= parseInt(actualQTYTF.getValue())) && tempconsumd <= temp) {
                                var consumptionData = {};
                                var createJSONData = {};
                                consumptionData.ContextId = CONTEXT_OBJECT.ContextId;
                                consumptionData.UnitKey = batchNumberTF.getValue();
                                consumptionData.PbomName = pbomNameTF.getValue();
                                consumptionData.PMaterialName = packingMaterialTF.getValue();
                                consumptionData.secPackingMaterialName = secPackingMaterialTF.getValue();
                                consumptionData.ConsumeSecondaryPackingQTY = ConsumeSecondaryPackingTF.getValue();
                                consumptionData.PlanBatchNumber = PlanedBatchNumberTF.getValue();
                                consumptionData.ConsumedQty = ConsumeQuantityTF.getValue();
                                consumptionData.ConsumedPackMtlQty = ConsumePackingTF.getValue();
                                consumptionData.PlannedQty = actualQTYTF.getValue();
                                consumptionData.UserName = sessionUserId;
                                consumptionData.FinishedGoodKey = FinishedGoodKeyId;
                                consumptionData.Con = "PACKING";
                                consumptionData.fgPlnOrdr = fgPlanOrder;
                                createJSONData.JSONEntityData = consumptionData;
                                createJSONData.schemaName = schemaPackName;
                                createJSONData.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateConsumptionPacking.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(createJSONData),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(data) {
                                        serverResponseTV.setText(data);
                                        consumptionStatusData();
                                        BacthQTY();
                                    },
                                    error: function(response) {
                                        console.log("Request Failed==>", response);
                                        if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                        else serverResponseTV.setText("Invalid Service Name");
                                    },
                                });
                            } else {
                                sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                            }
                        } else {
                            console.log("Before else part");
                            if ((totalQuantity == 0 || totalQuantity == undefined || totalQuantity == '' || totalQuantity == null) && (totalConsumedQuantity == 0 || totalConsumedQuantity == undefined || totalConsumedQuantity == '' || totalConsumedQuantity == null)) {
                                console.log("else part");
                                if (parseFloat(ConsumeQuantityTF.getValue()) <= parseFloat(actualQTYTF.getValue())) {
                                    var consumptionData = {};
                                    var createJSONData = {};
                                    consumptionData.ContextId = CONTEXT_OBJECT.ContextId;
                                    consumptionData.UnitKey = batchNumberTF.getValue();
                                    consumptionData.PbomName = pbomNameTF.getValue();
                                    consumptionData.PMaterialName = packingMaterialTF.getValue();
                                    consumptionData.PlanBatchNumber = PlanedBatchNumberTF.getValue();
                                    consumptionData.ConsumedQty = ConsumeQuantityTF.getValue();
                                    consumptionData.ConsumedPackMtlQty = ConsumePackingTF.getValue();
                                    consumptionData.PlannedQty = actualQTYTF.getValue();
                                    consumptionData.UserName = sessionUserId;
                                    consumptionData.FinishedGoodKey = FinishedGoodKeyId;
                                    consumptionData.Con = "PACKING";
                                    consumptionData.fgPlnOrdr = fgPlanOrder;
                                    createJSONData.JSONEntityData = consumptionData;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/CreateConsumptionPacking.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(createJSONData),
                                        dataType: "json",
                                        beforeSend: function(data) {
                                            sap.ui.core.BusyIndicator.show(0);
                                        },
                                        complete: function(data) {
                                            sap.ui.core.BusyIndicator.hide();
                                        },
                                        success: function(data) {
                                            serverResponseTV.setText(data);
                                            consumptionStatusData();
                                            BacthQTY();
                                        },
                                        error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                            else serverResponseTV.setText("Invalid Service Name");
                                        },
                                    });
                                } else {
                                    sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                                }
                            } else {
                                sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                            }
                        }
                        console.log("3", totalQuantity);
                        //BacthQTY();
                        console.log("4", totalQuantity);
                    } else {
                        sap.ui.commons.MessageBox.alert("Consume Quantity should be less that Actual Quantity");
                    }
                } else {
                    sap.ui.commons.MessageBox.alert("Filed should not be empty and Zero!");
                }
            }
            /* batchNumberTF.setValue("");
             pbomNameTF.setValue("");
             packingMaterialTF.setValue("");
             PlanedBatchNumberTF.setValue("");
             ConsumeQuantityTF.setValue("");
             remainedPackQTYTF.setValue("");
             actualQTYTF.setValue("");
             ConsumePackingTF.setValue("");
             secPackingMaterialTF.setValue("");
             remainedFGQTYTF.setValue("");
             ConsumeSecondaryPackingTF.setValue("");
             remainedSecPackQTYTF.setValue("");*/
        }

        function validate() {
            if (!ConsumeQuantityTF.getValue().match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                mbox("ERROR", "Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
            if (!ConsumePackingTF.getValue().match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                mbox("ERROR", "PackingQuantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
            return true;
        }

        function consumePackingMaterial() {
            console.log("consumePackingMaterial 1", totalQuantity, 'totalConsumedQuantity', totalConsumedQuantity);
            console.log("consumePackingMaterial 2", totalQuantity, 'totalConsumedQuantity: ', totalConsumedQuantity);
            if (batchNumberTF.getValue() != null && pbomNameTF.getValue() != null && ConsumeQuantityTF.getValue() != null && ConsumePackingTF.getValue() != null && batchNumberTF.getValue() != "" && pbomNameTF.getValue() != "" && ConsumeQuantityTF.getValue() != "" && ConsumePackingTF.getValue() != "" && ConsumeQuantityTF.getValue() != 0 && ConsumePackingTF.getValue() != 0 && ConsumeQuantityTF.getValue() >= 0 && ConsumePackingTF.getValue() >= 0) {
                console.log("ConsumeQuantityTF-", ConsumeQuantityTF.getValue());
                console.log("ConsumePackingTF-", ConsumePackingTF.getValue());
                console.log("actualQTYTF-", actualQTYTF.getValue());
                console.log("totalQuantity-", totalQuantity);
                if (parseFloat(ConsumeQuantityTF.getValue()) <= parseFloat(actualQTYTF.getValue())) {
                    var temp = parseInt(totalQuantity);
                    console.log('temp val', temp);
                    var tempconsumd = parseInt(ConsumeQuantityTF.getValue());
                    if (temp > 0) {
                        console.log("if part");
                        if (temp > 0 && (parseInt(totalConsumedQuantity) <= parseInt(actualQTYTF.getValue())) && tempconsumd <= temp) {
                            var consumptionData = {};
                            var createJSONData = {};
                            consumptionData.ContextId = CONTEXT_OBJECT.ContextId;
                            consumptionData.UnitKey = batchNumberTF.getValue();
                            consumptionData.PbomName = pbomNameTF.getValue();
                            consumptionData.PMaterialName = packingMaterialTF.getValue();
                            consumptionData.PlanBatchNumber = PlanedBatchNumberTF.getValue();
                            consumptionData.ConsumedQty = ConsumeQuantityTF.getValue();
                            consumptionData.ConsumedPackMtlQty = ConsumePackingTF.getValue();
                            consumptionData.PlannedQty = actualQTYTF.getValue();
                            consumptionData.UserName = sessionUserId;
                            consumptionData.FinishedGoodKey = FinishedGoodKeyId;
                            consumptionData.Con = "PACKING";
                            createJSONData.JSONEntityData = consumptionData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/CreateConsumptionPacking.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(data) {
                                    serverResponseTV.setText(data);
                                    consumptionStatusData();
                                    BacthQTY();
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                    else serverResponseTV.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                        }
                    } else {
                        console.log("Before else part");
                        if ((totalQuantity == 0 || totalQuantity == undefined || totalQuantity == '' || totalQuantity == null) && (totalConsumedQuantity == 0 || totalConsumedQuantity == undefined || totalConsumedQuantity == '' || totalConsumedQuantity == null)) {
                            console.log("else part");
                            if (parseFloat(ConsumeQuantityTF.getValue()) <= parseFloat(actualQTYTF.getValue())) {
                                var consumptionData = {};
                                var createJSONData = {};
                                consumptionData.ContextId = CONTEXT_OBJECT.ContextId;
                                consumptionData.UnitKey = batchNumberTF.getValue();
                                consumptionData.PbomName = pbomNameTF.getValue();
                                consumptionData.PMaterialName = packingMaterialTF.getValue();
                                consumptionData.PlanBatchNumber = PlanedBatchNumberTF.getValue();
                                consumptionData.ConsumedQty = ConsumeQuantityTF.getValue();
                                consumptionData.ConsumedPackMtlQty = ConsumePackingTF.getValue();
                                consumptionData.PlannedQty = actualQTYTF.getValue();
                                consumptionData.UserName = sessionUserId;
                                consumptionData.FinishedGoodKey = FinishedGoodKeyId;
                                consumptionData.Con = "PACKING";
                                createJSONData.JSONEntityData = consumptionData;
                                createJSONData.schemaName = schemaPackName;
                                createJSONData.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateConsumptionPacking.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(createJSONData),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(data) {
                                        serverResponseTV.setText(data);
                                        consumptionStatusData();
                                        BacthQTY();
                                    },
                                    error: function(response) {
                                        console.log("Request Failed==>", response);
                                        if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                        else serverResponseTV.setText("Invalid Service Name");
                                    },
                                });
                            } else {
                                sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                            }
                        } else {
                            sap.ui.commons.MessageBox.alert("Quantity not available in Store.");
                        }
                    }
                    console.log("3", totalQuantity);
                    //BacthQTY();
                    console.log("4", totalQuantity);
                } else {
                    sap.ui.commons.MessageBox.alert("Consume Quantity should be less that Actual Quantity");
                }
            } else {
                sap.ui.commons.MessageBox.alert("Filed should not be empty and Zero!");
            }
        }
        // this function is use to create consumption records.
        function verifyInputField() {
            var partSerial = [];
            partSerial = PlanedBatchNumberTF.getValue().split(".");
            if (partSerial[0].length > 7) {
                mbox("ERROR", "Part Serial ", "Please Enter the limited length eg:1234567.123 !");
                return false;
            }
            if (partSerial[1] != undefined) {
                if (partSerial[1].length > 3) {
                    mbox("ERROR", "Part Serial ", "Please Enter the limited length eg:1234567.123 !");
                    return false;
                }
            }
        }
        consumptionStatusData();

        function consumptionStatusData() {
            var conModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = "ConsumptionPackingRecord";
            viewData.Projection = {
                UnitKey: true,
                PbomName: true,
                PMaterialName: true,
                PlanBatchNumber: true,
                ConsumedQty: true,
                ConsumedPackMtlQty: true,
                PlannedQty: true,
                ConsumptionTime: true,
                UserName: true
            };
            viewData.TimeZone = [{
                ColumnName: "ConsumptionTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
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
                    var conModel = new sap.ui.model.json.JSONModel();
                    conModel.setData({
                        rows: unitDatavalue,
                        consumedCols: consumedCols
                    });
                    unitStatusDataTable.setModel(conModel);
                    unitStatusDataTable.bindAggregation("columns", "/consumedCols/cols", function(sId, oContext) {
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
                    unitStatusDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                }
            });
        }
        layoutUnit.createRow(batchNumberLabel, batchNumberTF, pbomNameLabel, pbomNameTF, packingMaterialLabel, packingMaterialTF);
        layoutUnit.createRow(partSeriallbl, PlanedBatchNumberTF, ConsumeQuantityLabel, ConsumeQuantityTF, remainedPackQTYLabel, remainedPackQTYTF);
        layoutUnit.createRow(actualQTYLabel, actualQTYTF, ConsumePackingLabel, ConsumePackingTF, secondaryPackingLabel, secPackingMaterialTF);
        layoutUnit.createRow(remainedFGQTYLabel, remainedFGQTYTF, ConsumeSecondaryPackingLabel, ConsumeSecondaryPackingTF, remainedSecPackQTYLabel, remainedSecPackQTYTF);
        layoutUnit.createRow(conumeButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(serverResponseTV);
        serverResponseMLC.addContent(serverResponseTV1);
        //serverResponseMLC.addContent(consumptionStatusDataTable);
        serverResponseMLC.addContent(unitStatusDataTable);
        layoutUnit.createRow(serverResponseMLC);
        return layoutUnit;
    }
});