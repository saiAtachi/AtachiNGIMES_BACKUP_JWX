sap.ui.jsview("com.atachi.base.shopfloor.ConsumptionBatch", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ConsumptionBatch";
    },
    createContent: function(oController) {
        var consumedCols = {
            "cols": [{
                    "ColumnName": "PartSerial",
                    "BindingAttribute": "PartSerial",
                    "width": "130px"
                }, {
                    "ColumnName": "BomItemName",
                    "BindingAttribute": "BomItemKey/BomItemName",
                    "width": "130px"
                }, {
                    "ColumnName": "PartName",
                    "BindingAttribute": "ConsumedPart/PartName",
                    "width": "140px"
                }, {
                    "ColumnName": "PartType",
                    "BindingAttribute": "ConsumedPart/PartType",
                    "width": "130px"
                },
                /*{
                	"ColumnName" : "PartSerial",
                	"BindingAttribute" : "PartSerial","width": "130px"
                	
                },*/
                {
                    "ColumnName": "WorkflowName",
                    "BindingAttribute": "WorkflowKey/WorkflowName",
                    "width": "130px"
                },
                /*{
                	"ColumnName" : "WorkFlowStep",
                	"BindingAttribute" : "WorkFlowStep","width": "130px"
                },*/
                {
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
                },
            ]
        };
        var conumptionplans = {
            "cols": [
                /*{
					        	"ColumnName" : "PartSerial",
								"BindingAttribute" : "PartSerial",
								"width": "130px"
					        },*/
                {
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
                },
            ]
        };
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px'
        });
        var oItemTemplate1 = new sap.ui.core.ListItem();
        oItemTemplate1.bindProperty("text", "partType");
        var unitNumberLabel = new sap.ui.commons.Label({
            text: "Unit Number:"
        });
        var partSerialFlag = false;
        var unitNumberTF = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    onChangeUnitNumber();
                }
            }
            /*,

            			suggest : function(oEvent) {

            				var filterValue = oEvent.getParameter("value");
            				if (filterValue != "") {
            					clearAllfields();
            					onChangeUnitNumber();

            				} 
            				
            			}*/
        });
        /*	new sap.ui.commons.DropdownBox( {
        	change:onChangeUnitNumber
        });
        	*/
        var partNumberLabel = new sap.ui.commons.Label({
            text: "Part Name:"
        });
        var partNumberTF = new sap.ui.commons.DropdownBox({
            tooltip: "Part Number",
            editable: true,
            change: onChangePartNumber
        });
        var partTypeLabel = new sap.ui.commons.Label({
            text: "Part Type:"
        });
        var partTypeTF = new sap.ui.commons.TextField({
            tooltip: "Part Type",
            editable: false
        });
        //partNumberTF.bindProperty("text","PartKey/PartName");
        var partSeriallbl = new sap.ui.commons.Label({
            text: "Part Serial:"
        });
        var partSerialTF = new sap.ui.commons.TextField({
            tooltip: "Part Serial",
            editable: false,
            change: function() {
                this.setValueState(sap.ui.core.ValueState.Error);
                if (this.getValue().length > ValidationLimits.ATA_167_PART_SERIAL_LENGTH) {
                    mbox("ERROR", "Part Serial", ValidationMessages.ATA_0092_PART_SERIAL_ITEM_ERROR);
                    partSerialFlag = false;
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    partSerialFlag = true;
                }
            }
        });
        var quantityLabel = new sap.ui.commons.Label({
            text: "Quantity:"
        });
        var quantityTF = new sap.ui.commons.TextField({
            tooltip: "Quantity",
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
        //unitNumberTF.attachChange(function(){onChangeUnitNumber();});
        consumptionStatusDataTable.removeAllColumns();
        var unitStatusDataTable = new sap.ui.table.DataTable({
            title: "Consumed Parts",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        unitStatusDataTable.removeAllColumns();
        //onitBatchLoad() ;
        /*
        function onitBatchLoad() {
		
        	var onChangeLoad = {};
        	onChangeLoad.EntityName = "Unit";
        	//onChangeLoad.Condition=[{ColumnName:"Status",Value :"UNIT_STARTED"}]
        	onChangeLoad.Projection = {
        			
        			UnitNumber:true

        		
        	};
        	$
        			.ajax({
        				type : "POST",
        				url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
        				contentType : "application/json",
        				data : JSON.stringify(onChangeLoad),
        				dataType : "json",
        				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
        				
        					
        			for (var i = 0; i < data.length; i++){
        				unitNumberTF
        						.addItem(new sap.ui.core.ListItem(
        								{
        									text : data[i].UnitNumber
        											
        								}));
        				
        				}
        			try{
        				unitNumberTF.fireChange();
        			}catch(exception ){}
        		
        			}
        			});
        			}*/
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
            //quantityTF.setEditable(false);
            quantityTF.setValue("");
            unitStatusDataTable.destroyNoData();
            unitStatusDataTable.clearSelection();
            consumptionStatusDataTable.destroyNoData();
            consumptionStatusDataTable.clearSelection();
            partNumberTF.removeAllItems();
            partSerialTF.setValue("");
            partTypeTF.setValue("");
            uom.setText("");
        }
        clearAllfields();
        //consumptionStatusData();
        function onChangePartNumber() {
            quantityTF.setValue("");
            partBatchNumberCall();
            if (partNumberTF.getValue() != null && partNumberTF.getValue() != "") {
                var Part = partNumberTF.getValue().toString().split("__");
                var oAttributeMapData_part = {};
                oAttributeMapData_part.EntityName = "Part";
                oAttributeMapData_part.Condition = [{ ColumnName: "PartName", Value: Part[0] }, { ColumnName: "PartRevision", Value: Part[1] }];
                oAttributeMapData_part.Projection = {
                    PartType: true,
                    UOM: true
                };
                oAttributeMapData_part.schemaName = schemaPackName;
                oAttributeMapData_part.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData_part),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        console.log("data", data);
                        partTypeTF.setValue(data[0].PartType);
                        uom.setText(data[0].UOM);
                        if (data[0].UOM == "EACH") {
                            quantityTF.setValue("1");
                            quantityTF.setEditable(false);
                        } else {
                            quantityTF.setEditable(true);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                        else serverResponseTV.setText("Invalid Service Name");
                    },
                });
            }
        }
        // this function is use to call change event if unit no is changed.
        function onChangeUnitNumber() {
            partNumberTF.removeAllItems();
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue() }, Status: 'UNIT_STARTED' };
            viewData.Projection = { UnitKey: { UnitKey: true } };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(Datavalues) {
                    var consumptionoModel = new sap.ui.model.json.JSONModel();
                    if (Datavalues != null && Datavalues != "") {
                        var viewData = {};
                        viewData.EntityName = "ConsumptionPlan";
                        //viewData.SubEntityName  = "ConsumptionRecord";
                        viewData.Match = { UnitKey: Datavalues[0].UnitKey };
                        viewData.Projection = { UnitKey: { UnitNumber: true }, OrderItemKey: { OrderItemKey: true }, BomItemKey: { BomItemName: true, Sequence: true, WorkflowKey: { WorkflowName: true }, WorkflowStepKey: { SourceName: true } }, PartKey: { PartName: true, PartType: true, PartRevision: true }, PlannedQty: true, ConsumedQty: true, WorkFlow: true, IssueStep: true, PlanCreationTime: true };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                            success: function(Data) {
                                console.log("data11111111111--", Data);
                                if (Data != null && Data != "") {
                                    consumptionoModel.setData({ rows: Data, conumptionplans: conumptionplans });
                                    consumptionStatusDataTable.setModel(consumptionoModel);
                                    consumptionStatusDataTable.bindAggregation("columns", "/conumptionplans/cols", function(sId, oContext) {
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
                                    consumptionStatusDataTable.bindRows("/rows");
                                    /*consumptionoModel.setData({rowvalue: Data});
 						    consumptionStatusDataTable.setModel(consumptionoModel);
 						    consumptionStatusDataTable.bindRows("/rowvalue");*/
                                    for (var i = 0; i < Data.length; i++) partNumberTF.addItem(new sap.ui.core.ListItem({ text: Data[i].PartKey.PartName + "__" + Data[i].PartKey.PartRevision }));
                                    try {
                                        partNumberTF.fireChange()
                                    } catch (exception) {}
                                    consumptionStatusData();
                                } else {
                                    consumptionoModel.setData({ rows: Data, conumptionplans: conumptionplans });
                                    consumptionStatusDataTable.setModel(consumptionoModel);
                                    serverResponseTV.setText("No Values Found");
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                else serverResponseTV.setText("Invalid Service Name");
                            }
                        });
                    } else {
                        consumptionoModel.setData({ rows: "", conumptionplans: conumptionplans });
                        consumptionStatusDataTable.setModel(consumptionoModel);
                        //sap.ui.commons.MessageBox.alert("Unit Not Yet Started/Invalid Unit Number");
                        mbox("ERROR", "Unit Number", "Unit Not Yet Started/Invalid Unit Number");
                        clearAllfields();
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                }
            });
        }

        function partBatchNumberCall() {
            var partName = partNumberTF.getValue();
            var viewData = {};
            viewData.EntityName = "FinishedGoodStore";
            viewData.Condition = [{ ColumnName: "ProductName", Value: partName }];
            viewData.Projection = { BatchNumber: true };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    console.log("Data", data);
                    var batchNumber = data[0].BatchNumber;
                    console.log("orderNumber", batchNumber);
                    partSerialTF.setValue(batchNumber);
                    conumeButton.setEnabled(true);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    conumeButton.setEnabled(false);
                    serverResponseTV.setText("Product Not available in Finished Material Master.");
                },
            });
        }

        function onconsumePlan() {
            // clearAllfields();
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue() }, Status: 'UNIT_STARTED' };
            viewData.Projection = { UnitKey: { UnitKey: true } };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(Datavalues) {
                    var consumptionoModel = new sap.ui.model.json.JSONModel();
                    if (Datavalues != null && Datavalues != "") {
                        var viewData = {};
                        viewData.EntityName = "ConsumptionPlan";
                        viewData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue() } };
                        viewData.Projection = { UnitKey: { UnitNumber: true }, OrderItemKey: { OrderItemKey: true }, BomItemKey: { BomItemName: true, Sequence: true, WorkflowKey: { WorkflowName: true }, WorkflowStepKey: { SourceName: true } }, PartKey: { PartName: true, PartType: true, PartRevision: true }, PartSerial: true, PlannedQty: true, ConsumedQty: true, WorkFlow: true, IssueStep: true, PlanCreationTime: true };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                            success: function(Data) {
                                if (Data != null && Data != "") {
                                    consumptionoModel.setData({ rows: Data, conumptionplans: conumptionplans });
                                    consumptionStatusDataTable.setModel(consumptionoModel);
                                    consumptionStatusDataTable.bindAggregation("columns", "/conumptionplans/cols", function(sId, oContext) {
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
                                    consumptionStatusDataTable.bindRows("/rows");
                                    consumptionoModel.setData({ rowvalue: Data });
                                    consumptionStatusDataTable.setModel(consumptionoModel);
                                    consumptionStatusDataTable.bindRows("/rowvalue");
                                    for (var i = 0; i < Data.length; i++) partNumberTF.addItem(new sap.ui.core.ListItem({ text: Data[i].PartKey.PartName + "__" + Data[i].PartKey.PartRevision }));
                                    consumptionStatusData();
                                } else {
                                    consumptionoModel.setData({ rows: Data, conumptionplans: conumptionplans });
                                    consumptionStatusDataTable.setModel(consumptionoModel);
                                    serverResponseTV.setText("No Values Found");
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                else serverResponseTV.setText("Invalid Service Name");
                            }
                        });
                    } else {
                        consumptionoModel.setData({ rows: "", conumptionplans: conumptionplans });
                        consumptionStatusDataTable.setModel(consumptionoModel);
                        //sap.ui.commons.MessageBox.alert("Unit Not Yet Started/Invalid Unit Number");
                        mbox("ERROR", "Unit Number", "Unit Not Yet Started/Invalid Unit Number");
                        clearAllfields();
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                }
            });
        }

        function consumptionStatusData() {
            var partName = partNumberTF.getValue().split("__");
            var unitNumber = unitNumberTF.getValue();
            var conModel = new sap.ui.model.json.JSONModel();
            unitStatusDataTable.destroyNoData();
            unitStatusDataTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "ConsumptionRecord";
            //viewData.Sum        = true;
            if (unitNumber != null && unitNumber != "") viewData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue() } };
            viewData.Projection = { UnitKey: { UnitNumber: true }, BomItemKey: { BomItemName: true }, WorkflowKey: { WorkflowName: true }, WorkFlowStep: true, Sequence: true, PlannedQty: true, ConsumedQty: true, ConsumedPart: { PartName: true, PartType: true }, PartSerial: true };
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
                    var conModel = new sap.ui.model.json.JSONModel();
                    conModel.setData({ rows: unitDatavalue, consumedCols: consumedCols });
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
        // this function is use to consume data.
        function consumeData() {
            if (unitNumberTF.getValue() != null && partNumberTF.getValue() != null && quantityTF.getValue() != null && unitNumberTF.getValue() != "" && partNumberTF.getValue() != "" && quantityTF.getValue() != "") {
                if (parseFloat(quantityTF.getValue()) > 0) {
                    var part = partNumberTF.getValue().toString().split("__");
                    var partNumber = null;
                    var partrevesion = null;
                    //var enteredquantity=quantityTF.getValue();
                    partNumber = part[0];
                    partrevesion = part[1];
                    var consumptionData = {};
                    var createJSONData = {};
                    consumptionData.ContextId = CONTEXT_OBJECT.ContextId;
                    consumptionData.partNumber = partNumber;
                    consumptionData.partRevision = part[1];
                    consumptionData.unitNumberTF = unitNumberTF.getValue();
                    consumptionData.partSerial = partSerialTF.getValue();
                    consumptionData.quantityTF = quantityTF.getValue();
                    consumptionData.productName = partNumberTF.getValue();
                    consumptionData.Operation = SHOPFLOOR_OPERATION_NAME;
                    consumptionData.UserName = sessionUserId;
                    consumptionData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue().trim() }, ConsumedPart: { PartName: partNumber } };
                    consumptionData.Match1 = { UnitKey: { UnitNumber: unitNumberTF.getValue().trim() }, PartKey: { PartName: partNumber } };
                    createJSONData.JSONEntityData = consumptionData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateConsumptionBatch.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(data) {
                            serverResponseTV.setText(data);
                            consumptionStatusData();
                            onChangeUnitNumber();
                            quantityTF.setValue("");
                            //sap.ui.commons.MessageBox.alert("Data Consumed");
                            //consumptionStatusData(unitNumberTF.getValue(),partNumberTF.getValue());                         			
                            //var url ="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zorderconsumptionSet(OrderNumber='"+unitDatavalue[0].OrderItemKey.OrderKey.OrderNumber+"',Item='"+unitDatavalue[0].OrderItemKey.OrderItemNumber+"',Component='"+unitDatavalue[0].BomItemKey.BomItemName+"',Qty='"+parseFloat(quantityTF)+"')?$format=json";
                            //This line is used for sap call
                            /*var url ="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zorderconsumptionSet(OrderNumber='000060003809',Item='0001',Component='S_HDD_1',Qty=1)?$format=json";
                            xdr(url, "GET");*/
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) {
                                serverResponseTV.setText(JSON.stringify(response.responseText));
                                //  quantityTF.setValue("");
                            } else {
                                serverResponseTV.setText("Invalid Service Name");
                            }
                        },
                    });
                } else {
                    sap.ui.commons.MessageBox.alert("Please Correct the Part Serial Length");
                }
            } else {
                sap.ui.commons.MessageBox.alert("Please enter all the field!");
            }
        }
        // this function is use to create consumption records.
        function createConsumptionRecord(unitDatavalue, quantityTF) {
            var consumptionData = {};
            var createJSONData = {};
            consumptionData.UnitKey = { SubEntity: "Unit", Key: { UnitKey: unitDatavalue[0].UnitKey.UnitKey } };
            consumptionData.ConsumedPart = { SubEntity: "Part", Key: { PartName: unitDatavalue[0].PartKey.PartName, PartRevision: parseInt(unitDatavalue[0].PartKey.PartRevision) } };
            consumptionData.BomItemKey = { SubEntity: "BomItem", Key: { BomItemName: unitDatavalue[0].BomItemKey.BomItemName } };
            consumptionData.ConsumedQty = parseFloat(quantityTF);
            consumptionData.PlannedQty = parseFloat(unitDatavalue[0].PlannedQty);
            consumptionData.Sequence = unitDatavalue[0].BomItemKey.Sequence.toString();
            consumptionData.ConsumptionStartTime = new Date();
            consumptionData.ConsumptionEndTime = new Date();
            //consumptionData.WorkflowKey       =  unitDatavalue[0].BomItemKey.WorkflowKey.WorkflowName;
            //consumptionData.WorkFlowStep      =  unitDatavalue[0].BomItemKey.WorkflowStepKey.SourceName;
            consumptionData.ContextId = { SubEntity: "Context", Key: { ContextId: CONTEXT_OBJECT.ContextId } };
            consumptionData.Actions = "Consumed";
            consumptionData.Comments = "Consumption";
            createJSONData.JSONEntityData = consumptionData;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/CreateConsumption.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    serverResponseTV.setText(data);
                    sap.ui.commons.MessageBox.alert("Data Consumed");
                    consumptionStatusData();
                    //var url ="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zorderconsumptionSet(OrderNumber='"+unitDatavalue[0].OrderItemKey.OrderKey.OrderNumber+"',Item='"+unitDatavalue[0].OrderItemKey.OrderItemNumber+"',Component='"+unitDatavalue[0].BomItemKey.BomItemName+"',Qty='"+parseFloat(quantityTF)+"')?$format=json";
                    //This line is used for sap call
                    /*var url ="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zorderconsumptionSet(OrderNumber='000060003809',Item='0001',Component='S_HDD_1',Qty=1)?$format=json";
                    xdr(url, "GET");  */
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                    else serverResponseTV.setText("Invalid Service Name");
                },
            });
        }
        //   consumptionStatusData();
        function consumptionStatusData() {
            var partName = partNumberTF.getValue().split("__");
            var unitNumber = unitNumberTF.getValue();
            var conModel = new sap.ui.model.json.JSONModel();
            unitStatusDataTable.destroyNoData();
            unitStatusDataTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "ConsumptionRecord";
            //viewData.Sum        = true;
            if (unitNumber != null && unitNumber != "") viewData.Match = { UnitKey: { UnitNumber: unitNumberTF.getValue() } };
            viewData.Projection = { UnitKey: { UnitNumber: true }, BomItemKey: { BomItemName: true }, WorkflowKey: { WorkflowName: true }, WorkFlowStep: true, Sequence: true, PlannedQty: true, ConsumedQty: true, ConsumedPart: { PartName: true, PartType: true }, PartSerial: true };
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
                    var conModel = new sap.ui.model.json.JSONModel();
                    conModel.setData({ rows: unitDatavalue, consumedCols: consumedCols });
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

        function verifyInputField() {
            var partSerial = [];
            partSerial = partSerialTF.getValue().split(".");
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

        function xdr(url, method) {
            var req;
            //FireBox and Crome supported code.
            if (XMLHttpRequest) {
                req = new XMLHttpRequest();
                if ('withCredentials' in req) {
                    req.open(method, url, true);
                    //  
                    req.onerror = function() {
                        alert("Error" + req);
                    };
                    req.onreadystatechange = function() {
                        if (req.readyState === 4) {
                            if (req.status >= 200 && req.status < 400) {
                                var a = JSON.parse(req.responseText).d.Document;
                                /*if(array.length==orderArray.length)
                                {*/
                                console.log("Ok");
                                console.log("Erp Received", a);
                                /*}*/
                            } else {
                                alert("Response returned with non-OK status=");
                            }
                        }
                    };
                    req.send();
                }
            }
            // IE supported Code
            else if (XDomainRequest) {
                req = new XDomainRequest();
                req.open(method, url);
                req.onerror = function() {
                    alert("Error" + req);
                };
                req.onload = function() {
                    alert("Its working=" + req.responseText);
                };
                req.withCredentials = 'true';
                console.log("req=", req);
                req.send();
            } else {
                alert("Response returned with non-OK status=");
            }
        }
        layoutUnit.createRow(unitNumberLabel, unitNumberTF, partNumberLabel, partNumberTF, partTypeLabel, partTypeTF);
        layoutUnit.createRow(partSeriallbl, partSerialTF, quantityLabel, quantityTF, uom, conumeButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(serverResponseTV);
        serverResponseMLC.addContent(serverResponseTV1);
        serverResponseMLC.addContent(consumptionStatusDataTable);
        serverResponseMLC.addContent(unitStatusDataTable);
        layoutUnit.createRow(serverResponseMLC);
        return layoutUnit;
    }
});