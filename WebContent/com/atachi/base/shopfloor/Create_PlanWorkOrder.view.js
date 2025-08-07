sap.ui.jsview("com.atachi.base.shopfloor.Create_PlanWorkOrder", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Create_PlanWorkOrder";
    },
    createContent: function(oController) {
        console.log('Screen Create_PlanWorkOrder.view');
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 9,
            widths: ['160px', '160px', '160px', '160px', '100px', '130px', '130px', '130px', '10px']
        });
        var avablQty = 0;
        var sequenceId = null;
        var bomflag = false;
        var spflag = false;
        var workflowflag = false;
        var plflag = false;
        var spObject = null;
        var gobalOrderNumber = null;
        var globalPlanOrder = null;
        var partType = null;
        var planflag = false;
        var quantityValue = true;
        var status="";
		var lotquantity="";
		var finalvalue=0;
        var partLabel = new sap.ui.commons.Label({
            text: "Part Name:",
            labelFor: "partsDropbox",
            required: true
        });
        var partDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8,
            change: function(oEvent) {
                var respo = getData();
                console.log('respo-->' + respo);
                if (!respo) {
                	/*woahPlanTable.clearSelection();
                    partDropBox.setValue("Select");
                    partDropBox.fireChange();
                    disabled();*/
                    refreshData.firePress();
                    return false;
                } else {
                    createNewWorkOrder.setEnabled(true);
                    submitWorkOrder.setEnabled(true);
                    requestChanges.setEnabled(true);
                    if (partDropBox.getValue() != "Select") {
                        createNewWorkOrder.setEnabled(true);
                        submitWorkOrder.setEnabled(false);
                        approveWorkOrder.setEnabled(false);
                        requestChanges.setEnabled(false);
                    }
                    woahPlanTable.clearSelection();
                }
            }
        });
        partDropBox.setPlaceholder("Select Part Number");
        var planLabel = new sap.ui.commons.Label({
            text: "Plan Order Number:",
            labelFor: "planOrder",
            required: true
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var planDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8,
            change: function() {
                getLotAvblQty();
            }
        });

        function getLotAvblQty() {
            var planOrderNumber = planDropBox.getValue();
            console.log('--- called ---' + planOrderNumber);
            if (planOrderNumber == "Select") {
                availablePlannedQty.setVisible(false);
                return false;
            }
            var plndQty = "";
            var viewData = {};
            viewData.EntityName = "PlanOrder";
            viewData.Condition = [{
                ColumnName: "PlanOrderNumber",
                Value: planOrderNumber,
            }];
            var showFlag = true;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data.length > 0) {
                        console.log('planorder:', data);
                        plndQty = data[0].Quantity;
                    } else {
                        showFlag = false;
                    }
                }
            });
            var woas = {}
            var totalWrkQty = 0;
            woas.EntityName = "WorkOrderApprovalStatus";
            woas.Condition = [{
                ColumnName: "PlannedOrderNumber.PlanOrderNumber",
                Value: planOrderNumber,
            }];
            var nanVar = true;
            woas.schemaName = schemaPackName;
            woas.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(woas),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data.length > 0) {
                        for (i = 0; i < data.length; i++) {
                            totalWrkQty = totalWrkQty + data[i].LotQuantity;
                        }
                        var a = isNaN(parseInt(totalWrkQty));
                        var b = isNaN(parseInt(plndQty))
                        console.log('a' + a + '<b>' + b);
                        if ((a == true) || (b == true)) {
                            nanVar = false;
                        }
                    } else {
                        nanVar = true;
                    }
                }
            });
            avablQty = parseInt(plndQty) - parseInt(totalWrkQty);
            console.log(parseInt(plndQty) - parseInt(totalWrkQty));
            console.log(parseInt(plndQty) + ":" + parseInt(totalWrkQty) + ":" + plndQty + ":");
            console.log('isNan-->' + nanVar);
            if (nanVar == true && showFlag == true) {
                availablePlannedQty.setText("Planned Qty:   " + plndQty + " ,  Available Qty: " + avablQty.toString());
                availablePlannedQty.setVisible(true);
            } else {
                availablePlannedQty.setVisible(false);
            }
            planDropBox.setValueState(sap.ui.core.ValueState.None)
        }
        planDropBox.attachChange(function() {
            if (planDropBox.getValue() == "Select") {
                createNewWorkOrder.setEnabled(true);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            } else {
                createNewWorkOrder.setEnabled(true);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            }
        });

        function DropData() {
            if (planDropBox.getValue() == "Select") {
                createNewWorkOrder.setEnabled(true);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            } else if (bomNameTF.getValue() == '' || bomNameTF.getValue() == null) {
                createNewWorkOrder.setEnabled(false);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            } else {
                createNewWorkOrder.setEnabled(true);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            }
        }
        planDropBox.setPlaceholder("Select Plan Order Number");
        var orderNumberLabel = new sap.ui.commons.Label({
            text: "Order Number Sequence:",
            required: true
        });
        var orderNumberTF = new sap.ui.commons.TextField({
            editable: false,
            //							value : "WO-XXXXXXXX"
        });
        var spNameLabel = new sap.ui.commons.Label({
            text: "Specification Name:",
            required: true
        });
        var spNameTF = new sap.ui.commons.TextField({
            editable: false
        });
        var workflowNameLabel = new sap.ui.commons.Label({
            text: "Workflow Name:",
            required: true
        });
        var workflowNameTF = new sap.ui.commons.TextField({
            editable: false
        });
        var plNameLabel = new sap.ui.commons.Label({
            text: "Production Line Name:",
            required: true
        });
        var plNameTF = new sap.ui.commons.TextField({
            editable: false
        });
        var bomNameLabel = new sap.ui.commons.Label({
            text: "Bom Name:",
            required: true
        });
        var bomNameTF = new sap.ui.commons.TextField({
            editable: false
        });
        var quantityLable = new sap.ui.commons.Label({
            text: "Lot Quantity :",
            required: true
        });
        var quantityTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
            	
            	
            	if(status=="REQUESTED_FOR_CHANGES"){
					if(parseInt(quantityTF.getValue())>parseInt(lotquantity)){
						var value=parseInt(quantityTF.getValue())-parseInt(lotquantity);
						if(value<=avablQty){
							submitWorkOrder.setEnabled(true);
							finalvalue=avablQty-value;
							//checkFlag=false;
						}else{
							//checkFlag=true;
							mbox("INFORMATION","Lot Quantity","Lot Quantity should be less than or equal to Available Qty");
							submitWorkOrder.setEnabled(false);
							//return false;
						}
					}else{
						var value=parseInt(lotquantity)-parseInt(quantityTF.getValue());
						finalvalue=avablQty+value;
					}
				}
            	
            	
            	
                var lotQtyFlag = true;
                lotQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") mbox("ERROR", "Lot Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Lot Quantity", ValidationMessages.ATA_009_NUMERIC);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    lotQtyFlag = true;
                }
                refreshBomItems(parseInt(quantityTF.getValue()))
            }
        });
        var serAllowedLable = new sap.ui.commons.Label({
            text: "Serialize Lot :",
            labelFor: "serAllowedCB"
        });
        // create check box for serAllowed.
        var serAllowedCB = new sap.ui.commons.CheckBox({
            change: function() {
                if (serAllowedCB.getChecked()) {
                    serAllowedCB.setText("True");
                } else {
                    serAllowedCB.setText("False");
                }
            }
        });
        serAllowedCB.setText(serAllowedCB.getChecked());
        if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
            //alert("ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity"+ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity);
            //quantityTF.setValue(ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity);
        }
        if (ACTIVE_CONFIGURATION_OBJ.SerializationAllowed == "TRUE") {
            serAllowedCB.setChecked(true);
        } else {
            serAllowedCB.setChecked(false);
        }
        // Create App User button
        var createNewWorkOrder = new sap.ui.commons.Button({
            text: "New WorkOrder",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var PlanDrop = partDropBox.getValue();
                if (PlanDrop.trim() == "Select") {
                    mbox("INFORMATION", "Part Name", "Please Select The Part Name");
                    return false;
                }
                if (planDropBox.getValue() == "Select") {
                    mbox("INFORMATION", "Plan Order Number", "Please Select The Plan Order Number");
                    planDropBox.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                sap.ui.commons.MessageBox.confirm("Are you sure you want to create a new work order for Part: " + partDropBox.getValue() + " and PlanOrderNumber: " + planDropBox.getValue(), fnCallbackConfirm, "Question");

                function fnCallbackConfirm(bResult) {
                    if (bResult === true) {
                        if (quantityTF.getValue() > avablQty) {
                            mbox("INFORMATION", "Lot Quantity", "Lot Quantity should be less than or equal to Available Qty");
                            return false;
                        }
                        if (quantityTF.getValue() == "" || quantityTF.getValue() == undefined || quantityTF.getValue() == '0') {
                            mbox("INFORMATION", "Lot Quantity", "Lot Quantity cannnot be Empty or Zero");
                            return false;
                        } else {
                            planDropBox.setValueState(sap.ui.core.ValueState.None);
                            createNewWorkOrders();
                        }
                    }
                    disableButtons();
                }
            }
        });
        // Create App User button
        var submitWorkOrder = new sap.ui.commons.Button({
            text: "Submit WorkOrder",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: submitWorkOrders
        });
        var partData = null;

        function ClearFields() {
            var Plan = partDropBox.getValue();
            if (Plan == "Select") {
                bomNameTF.setValue("");
                spNameTF.setValue("");
                plNameTF.setValue("");
                workflowNameTF.setValue("");
                orderNumberTF.setValue("");
                planDropBox.removeAllItems();
            } else if (Plan == "Select") {
                planDropBox.removeAllItems();
            }
        }

        function Refresh() {
            planDropBox.setValue("");
            bomNameTF.setValue("");
            spNameTF.setValue("");
            plNameTF.setValue("");
            workflowNameTF.setValue("");
            availablePlannedQty.setVisible(false);
        }
        partDropBox.attachChange(function() {
            if (partDropBox.getValue() == "Select") {
                quantityTF.setValue("");
                serverResponse.setText("");
                ClearFields();
                orderNumberTF.setValue("");
                consumptionPlanTable.unbindRows();
                workCenterEquipmentTable.unbindRows();
                disabled();
                woahPlanTable.clearSelection();
            } else if (partDropBox.getValue() != "Select") {
                if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined && partDropBox.getValue != "Select") {
                    quantityTF.setValue(ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity);
                }
               console.log("quantity set", quantityTF.getValue());
                DropData();
                serverResponse.setText("");
                woahPlanTable.clearSelection();
                var part = partDropBox.getValue()
                console.log("part" + part)
                var partname = part.split('_')[0];
                console.log("partname" + part)
                var partrevision = part.split('__')[1]
                console.log("partrevision" + part)
                var oAttributeMapData_part = {};
                oAttributeMapData_part.EntityName = "Part";
                oAttributeMapData_part.Condition = [{
                    ColumnName: "PartName",
                    Value: partname,
                }, {
                    ColumnName: "PartRevision",
                    Value: partrevision
                }];
                oAttributeMapData_part.Projection = {
                    PartType: true,
                    SpecificationName: {
                        SpecificationName: true,
                        WorkFlowName: {
                            WorkflowName: true
                        },
                        ProductionLineObject: {
                            ProductionLineName: true
                        },
                        BomName: {
                            BomName: true,
                            BomRevision: true
                        }
                    }
                };
                oAttributeMapData_part.schemaName = schemaPackName;
                oAttributeMapData_part.cdsName = cdsName;
                console.log("before ajax", quantityTF.getValue());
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
                        if (data != "") {
                            selectpartData = data;
                            if (selectpartData.length > 0) {
                                for (i = 0; i < selectpartData.length; i++) {
                                    poflag = true;
                                    var parttype = selectpartData[i].PartType;
                                    var speName = selectpartData[i].SpecificationName.SpecificationName;
                                    var Production = selectpartData[i].SpecificationName.ProductionLineObject.ProductionLineName;
                                    var work_flow = selectpartData[i].SpecificationName.WorkFlowName.WorkflowName
                                    if (parttype == 'PRODUCT') {
                                        orderNumberTF.setValue("FG-" + "XXXXXXXX");
                                        partType = "FG";
                                    } else {
                                        orderNumberTF.setValue("SFG-" + "XXXXXXXX");
                                        partType = "SFG";
                                    }
                                    if (partType == "FG") {
                                        getplanOrderNumber();
                                    } else if (partType == "SFG") {
                                        getplanOrdervalue();
                                    }
                                    spNameTF.setValue(speName);
                                    workflowNameTF.setValue(work_flow);
                                    plNameTF.setValue(Production);
                                }
                            }
                        }
                    }
                });
            }
        });
        //partDropBox.attachChange(function() {
        function getData() {
            Refresh();
            var respo = true;
            if (partDropBox.getValue() != "Select") {
            	if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
                   
                   quantityTF.setValue(ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity);
                }
                createNewWorkOrder.setEnabled(true);
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
                ClearFields();
                bomflag = false;
                spflag = false;
                workflowflag = false;
                plflag = false;
                poflag = false;
                var bomData = {};
                bomData.EntityName = "ConfigurationValues";
                bomData.Condition = [{
                    ColumnName: "EntityName",
                    Value: partDropBox.getValue(),
                }, {
                    ColumnName: "ConfigurationName",
                    Value: CONFIGURATION_NAME,
                }];
                bomData.Projection = {
                    AttributeValues: true,
                };
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            var tempValue = data[0].AttributeValues;
                            console.log("tempValue" + tempValue);
                            var tempArray = tempValue.split(";");
                            if (tempArray[0] != null && tempArray[0] != "") {
                                bomValue = tempArray[0];
                                bomNameTF.setValue(bomValue);
                                refreshBomItems(parseInt(quantityTF.getValue()))
                                console.log("partType-->" + partType);
                            } else {
                                mbox("ERROR", "Bom Not Available", "Bom was not available for the selected Part and Please configure it in Configuration Tab(PartNode).");
                            }
                        } else {
                            mbox("ERROR", "Part Not Available in Configuration", "Part was not configured in Configuration Tab(Part).");
                            ClearFields();
                            planDropBox.removeAllItems();
                            orderNumberTF.setValue("");
                            consumptionPlanTable.unbindRows();
                            workCenterEquipmentTable.unbindRows();
                            respo = false;
                            createNewWorkOrder.setEnabled(false);
                            submitWorkOrder.setEnabled(false);
                            approveWorkOrder.setEnabled(false);
                            requestChanges.setEnabled(false);
                        }
                    }
                });
                console.log("PartdAT", partData);
                if(respo){
                for (var i = 0; i < partData.length; i++) {
                    if (partDropBox.getValue() == (partData[i].PartName + "__" + partData[i].PartRevision)) {
                        spObject = partData[i].SpecificationName;
                        if (spObject != undefined && spObject != null) {
                            if (spObject.SpecificationName != undefined && spObject.SpecificationName != null) {
                                spflag = true;
                                spNameTF.setValue(spObject.SpecificationName);
                            } else {
                                mbox("ERROR", "SpecificationName Not Available", "SpecificationName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (spObject.WorkFlowName != undefined && spObject.WorkFlowName.WorkflowName != undefined) {
                                workflowflag = true;
                                workflowNameTF.setValue(spObject.WorkFlowName.WorkflowName);
                            } else {
                                mbox("ERROR", "WorkFlowName Not Available", "WorkFlowName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (partData[i].PartType != undefined && gobalOrderNumber == null) {
                                poflag = true;
                                console.log("spec", spObject.PartType);
                                if (partData[i].PartType == "PRODUCT") {
                                    orderNumberTF.setValue("FG-" + "XXXXXXXX");
                                    partType = "FG";
                                } else {
                                    orderNumberTF.setValue("SFG-" + "XXXXXXXX");
                                    partType = "SFG";
                                }
                                if (partType == "FG") {
                                    getplanOrderNumber();
                                } else if (partType == "SFG") {
                                    getplanOrdervalue();
                                }
                            }
                            if (spObject.ProductionLineObject != undefined && spObject.ProductionLineObject.ProductionLineName != undefined) {
                                plflag = true;
                                plNameTF.setValue(spObject.ProductionLineObject.ProductionLineName);
                                if (respo) {
                                    refreshWCandEquipment();
                                }
                            } else {
                                mbox("ERROR", "ProductionLine Not Available", "ProductionLine was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                        } else {
                            mbox("ERROR", "Specification Object Not Found ", "Specification Object was not available for the selected Part and Please configure it in Designer Tab(Part).");
                        }
                    }
                }
            }
            }
            return respo;
        }
        ///////////////////////////
        function getData1() {
            console.log("Row Selectd")
            Refresh();
            if (partDropBox.getValue() != "Select") {
                ClearFields();
                bomflag = false;
                spflag = false;
                workflowflag = false;
                plflag = false;
                poflag = false;
                var bomData = {};
                bomData.EntityName = "ConfigurationValues";
                bomData.Condition = [{
                    ColumnName: "EntityName",
                    Value: partDropBox.getValue(),
                }, {
                    ColumnName: "ConfigurationName",
                    Value: CONFIGURATION_NAME,
                }];
                bomData.Projection = {
                    AttributeValues: true,
                };
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            var tempValue = data[0].AttributeValues;
                            console.log("tempValue" + tempValue);
                            var tempArray = tempValue.split(";");
                            if (tempArray[0] != null && tempArray[0] != "") {
                                bomValue = tempArray[0];
                                bomNameTF.setValue(bomValue);
                                refreshBomItems(parseInt(quantityTF.getValue()))
                            } else {
                                mbox("ERROR", "Bom Not Available", "Bom was not available for the selected Part and Please configure it in Configuration Tab(PartNode).");
                            }
                        } else {
                            mbox("ERROR", "Part Not Available in Configuration", "Part was not configured in Configuration Tab(Part).");
                            createNewWorkOrder.setEnabled(false);
                            submitWorkOrder.setEnabled(false);
                            approveWorkOrder.setEnabled(false);
                            requestChanges.setEnabled(false);
                            ClearFields();
                            planDropBox.removeAllItems();
                            orderNumberTF.setValue("");
                            consumptionPlanTable.unbindRows();
                            workCenterEquipmentTable.unbindRows();
                            respo = false;
                        }
                    }
                });
                console.log("PartdAT", partData);
                for (var i = 0; i < partData.length; i++) {
                    if (partDropBox.getValue() == (partData[i].PartName + "__" + partData[i].PartRevision)) {
                        spObject = partData[i].SpecificationName;
                        if (spObject != undefined && spObject != null) {
                            if (spObject.SpecificationName != undefined && spObject.SpecificationName != null) {
                                spflag = true;
                                spNameTF.setValue(spObject.SpecificationName);
                            } else {
                                mbox("ERROR", "SpecificationName Not Available", "SpecificationName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (spObject.WorkFlowName != undefined && spObject.WorkFlowName.WorkflowName != undefined) {
                                workflowflag = true;
                                workflowNameTF.setValue(spObject.WorkFlowName.WorkflowName);
                            } else {
                                mbox("ERROR", "WorkFlowName Not Available", "WorkFlowName was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                            if (partData[i].PartType != undefined && gobalOrderNumber == null) {
                                poflag = true;
                                console.log("spec", spObject.PartType);
                                if (partData[i].PartType == "PRODUCT") {
                                    orderNumberTF.setValue("FG-" + "XXXXXXXX");
                                    partType = "FG";
                                } else {
                                    orderNumberTF.setValue("SFG-" + "XXXXXXXX");
                                    partType = "SFG";
                                }
                                if (partType == "FG") {
                                    getplanOrderNumber();
                                } else if (partType == "SFG") {
                                    getplanOrdervalue();
                                }
                            }
                            if (spObject.ProductionLineObject != undefined && spObject.ProductionLineObject.ProductionLineName != undefined) {
                                plflag = true;
                                plNameTF.setValue(spObject.ProductionLineObject.ProductionLineName);
                                refreshWCandEquipment();
                            } else {
                                mbox("ERROR", "ProductionLine Not Available", "ProductionLine was not available for the Specification and Please create it in Designer Tab(Specification).");
                            }
                        } else {
                            mbox("ERROR", "Specification Object Not Found ", "Specification Object was not available for the selected Part and Please configure it in Designer Tab(Part).");
                        }
                    }
                }
            }
        }
        //Loading Parts
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Part";
        oAttributeMapData_part.Condition = [{
            ColumnName: "PartType",
            Value: ["PRODUCT", "SEMI-FINISHED"],
            ConType: "or"
        }];
        oAttributeMapData_part.Projection = {
            PartName: true,
            PartRevision: true,
            PartType: true,
            UOM: true,
            SpecificationName: {
                SpecificationName: true,
                WorkFlowName: {
                    WorkflowName: true
                },
                ProductionLineObject: {
                    ProductionLineName: true
                },
                BomName: {
                    BomName: true,
                    BomRevision: true
                }
            }
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            async: false,
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data != "") {
                    partData = data;
                    var obj = {};
                    obj.PartName = "Select";
                    obj.PartRevision = "";
                    data.splice(0, 0, obj);
                    for (var i = 0; i < data.length; i++) {
                        if (data[i].UOM != "EACH") {
                            if (i == 0) {
                                partDropBox.addItem(new sap.ui.core.ListItem({
                                    text: data[i].PartName + data[i].PartRevision
                                }));
                            } else {
                                partDropBox.addItem(new sap.ui.core.ListItem({
                                    text: data[i].PartName + "__" + data[i].PartRevision
                                }));
                            }
                        }
                    }
                    try {
                        partDropBox.fireChange();
                        //quantityTF.setValue("");
                    } catch (e) {}
                } else {}
            }
        });

        function disabled() {
            createNewWorkOrder.setEnabled(false);
            submitWorkOrder.setEnabled(false);
            approveWorkOrder.setEnabled(false);
            requestChanges.setEnabled(false);
        }

        function getplanOrdervalue() {
        	console.log("in getplanOrdervalue");
            var PlanPartNumber = partDropBox.getValue().split("__")[0]
            console.log("partname", PlanPartNumber)
            var oAttributeMapData_plan = {};
            oAttributeMapData_plan.EntityName = "PlanOrder";
            oAttributeMapData_plan.Condition = [ {
				ColumnName : "Status",
				Value : ["Inprogress","Open"]
				},
				{
				//ColumnName : "Product.PartName" ,
				ColumnName : "SemiFinishedPart.PartName",
				Value : PlanPartNumber
				}
				];
            oAttributeMapData_plan.Projection = {
                PlanOrderNumber: true
            };
            oAttributeMapData_plan.schemaName = schemaPackName;
            oAttributeMapData_plan.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData_plan),
                async: false,
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        planDropBox.removeAllItems();
                        planDropBox.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        for (var i = 0; i < data.length; i++) {
                        	console.log("in getplanOrdervalue",data[i].PlanOrderNumber);
                            console.log(">>>>>>>>>>>>><<<<<<<<<<<<<", data.length);
                            planDropBox.addItem(new sap.ui.core.ListItem({
                                text: data[i].PlanOrderNumber
                            }));
                        }
                    }
                }
            });
        }
        // Loading Parts
        function getplanOrderNumber() {
        	console.log("in getplanOrderNumber");
            var PlanPartNumber = partDropBox.getValue().split("__")[0]
            console.log("partname", PlanPartNumber)
            var oAttributeMapData_plan = {};
            oAttributeMapData_plan.EntityName = "PlanOrder";
           /* oAttributeMapData_plan.Condition = [{
                ColumnName: "Product.PartName",
                Value: PlanPartNumber,
            }, {
                ColumnName: "Status",
                Value: "Inprogress",
            }, {
                ColumnName: "Status",
                Value: "Open",
                ConType: "or"
            }];*/
            oAttributeMapData_plan.Condition = [ {
				ColumnName : "Status",
				Value : ["Inprogress","Open"]
				},
				{
				ColumnName : "Product.PartName" ,
				//ColumnName : "SemiFinishedPart.PartName",
				Value : PlanPartNumber
				}
				];
            oAttributeMapData_plan.Projection = {
                PlanOrderNumber: true
            };
            oAttributeMapData_plan.schemaName = schemaPackName;
            oAttributeMapData_plan.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData_plan),
                async: false,
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        planDropBox.removeAllItems();
                        planDropBox.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        for (var i = 0; i < data.length; i++) {
                        	console.log("in getplanOrderNumber",data[i].PlanOrderNumber);
                            console.log(">>>>>>>>>>>>><<<<<<<<<<<<<", data.length);
                            planDropBox.addItem(new sap.ui.core.ListItem({
                                text: data[i].PlanOrderNumber
                            }));
                        }
                    }
                }
            });
        }
        var bomItemCols = {
            "cols": [{
                "ColumnName": "BomItemName",
                "BindingAttribute": "BomItemName",
                "width": "50px"
            }, {
                "ColumnName": "PlannedQty",
                "BindingAttribute": "PlannedQty",
                "width": "50px"
            }, {
                "ColumnName": "Level",
                "BindingAttribute": "Level",
                "width": "50px"
            }, {
                "ColumnName": "Sequence",
                "BindingAttribute": "Sequence",
                "width": "50px"
            }]
        };
        var consumptionPlanTable = new sap.ui.table.DataTable({
            title: " Bom Items / Recipe",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });

        function refreshBomItems(batchQuantity) {
            batchQuantity = ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
            var viewData = {};
            var tempBom = bomValue.split("__");
            if (tempBom.length == 2) {
                var bomData = {};
                bomData.EntityName = "BomItem";
                bomData.Condition = [{
                    ColumnName: "BomKey.BomName",
                    Value: tempBom[0],
                }, {
                    ColumnName: "BomKey.BomRevision",
                    Value: parseInt(tempBom[1])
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
                    async: false,
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(Data) {
                        console.log('Data in ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity: ', ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity);
                        console.log('Data in test quantityTF', quantityTF.getValue());
                        if (Data.length > 0) {
                            bomflag = true;
                            if (batchQuantity != undefined) {
                                for (var index = 0; index < Data.length; index++) {
                                    var eachObj = Data[index];
                                    if (eachObj.PlannedQty != undefined && eachObj.PlannedQty != null) {
                                    	Data[index].PlannedQty = (quantityTF.getValue() / batchQuantity) * eachObj.PlannedQty;
                                        console.log('Data in Data[index].PlannedQty', Data[index].PlannedQty);
                                        console.log('Data in batchQuantity', batchQuantity);
                                        console.log('Data in eachObj.PlannedQty', eachObj.PlannedQty);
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
        }
        var workCenterEquipmentTable = new sap.ui.table.DataTable({
            title: "Available Work Centers And Equipments",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var oControl = new sap.ui.commons.TextView().bindProperty("text", "WorkCenter");
        workCenterEquipmentTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WorkCenter"
            }),
            template: oControl,
            sortProperty: "WorkCenter",
            filterProperty: "WorkCenter"
        }));
        var oControlEquipment = new sap.ui.commons.TextView().bindProperty("text", "Equipment");
        workCenterEquipmentTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Equipment"
            }),
            template: oControlEquipment,
            sortProperty: "Equipment",
            filterProperty: "Equipment"
        }));

        function refreshWCandEquipment() {
            var viewData = {};
            viewData.EntityName = "ConfigurationValues";
            viewData.Condition = [{
                ColumnName: "ConfigurationName",
                Value: configNameGlobal,
                ConType: "and"
            }, {
                ColumnName: "EntityName",
                Value: plNameTF.getValue(),
                ConType: "and"
            }];
            viewData.Projection = {
                AttributeValues: true,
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
                        var equipmentArray = [];
                        var equipmentJSONData = {};
                        var eqArray = [];
                        var workCenters = data[0].AttributeValues;
                        var workCentersArr = workCenters.split(";")
                        for (var index = 0; index < (workCentersArr.length - 1); index++) {
                            if (workCentersArr[index] != "") {
                                var eqData = {};
                                eqData.EntityName = "ConfigurationValues";
                                eqData.Condition = [{
                                    ColumnName: "ConfigurationName",
                                    Value: configNameGlobal,
                                    ConType: "and"
                                }, {
                                    ColumnName: "EntityName",
                                    Value: workCentersArr[index],
                                    ConType: "and"
                                }];
                                eqData.Projection = {
                                    AttributeValues: true,
                                    EntityName: true,
                                };
                                eqData.schemaName = schemaPackName;
                                eqData.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(eqData),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(eqValue) {
                                        if (eqValue != null && eqValue.length > 0) {
                                            var equipments = eqValue[0].AttributeValues;
                                            var equipmentsArr = equipments.split(";")
                                            for (var indexDCS = 0; indexDCS < (equipmentsArr.length - 1); indexDCS++) {
                                                if (equipmentsArr[indexDCS] != "" && equipmentArray.indexOf(equipmentsArr[indexDCS]) == -1) {
                                                    equipmentArray[equipmentArray.length] = equipmentsArr[indexDCS];
                                                    var newData = {};
                                                    newData.WorkCenter = eqValue[0].EntityName;
                                                    newData.Equipment = equipmentsArr[indexDCS];
                                                    eqArray[eqArray.length] = newData;
                                                }
                                            }
                                        }
                                        equipmentJSONData.rows = eqArray;
                                        if (index == (workCentersArr.length - 1)) {
                                            var eqModel = new sap.ui.model.json.JSONModel();
                                            eqModel.setData(equipmentJSONData);
                                            workCenterEquipmentTable.setModel(eqModel);
                                            workCenterEquipmentTable.bindRows("/rows");
                                        }
                                    }
                                });
                            }
                        }
                    }
                }
            });
        }

        function verifyInputField() {
            var lotqtyFlag = true;
            var lotQuantity = quantityTF.getValue().trim();
            if (quantityTF.getValue() == 0) {
                mbox("ERROR", "Lot Quantity", "This field should not be zero or empty !");
                quantityTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!lotQuantity.match(ValidationRegex.ATA_202_NUMERIC)) {
                mbox("ERROR", "Lot Quantity", ValidationMessages.ATA_009_NUMERIC);
                return false;
            } else if (lotQuantity.length > 7) {
                mbox("ERROR", "Lot Quantity", "Lot Quantity length must be less or equal to 7 number !");
                return false;
            }
            quantityTF.setValueState(sap.ui.core.ValueState.Success);
            return true;
        }

        function createNewWorkOrders() {
            if (spObject != null && bomflag && spflag && workflowflag && plflag && poflag && quantityTF.getValue() != null && quantityTF.getValue() != "") {
                if (verifyInputField()) {
                    serverResponse.setText("");
                    if (serAllowedCB.getChecked()) {
                        if (parseInt(quantityTF.getValue()) <= ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity) {
                            createNewWorkOrder.setEnabled(false);
                            var partValue = partDropBox.getValue();
                            var partArray = partValue.split("__");
                            var bomValue = bomNameTF.getValue();
                            var bomArray = bomValue.split("__");
                            var workflowValue = workflowNameTF.getValue();
                            var data = {};
                            var createJSONData = {};
                            data.PartName = partArray[0];
                            data.PartRevision = partArray[1];
                            data.BomName = bomArray[0];
                            data.partType = partType;
                            data.PlanOrder = planDropBox.getValue();
                            data.BomRevision = bomArray[1];
                            data.WorkflowName = workflowValue;
                            data.LotQuantity = parseInt(quantityTF.getValue());
                            data.BomName = bomArray[0];
                            data.Originator = sessionUserId;
                            data.SpecificationName = spObject.SpecificationName;
                            data.ProductionLineName = spObject.ProductionLineObject.ProductionLineName;
                            data.Status = "CREATED";
                            createJSONData.cmd = "CreateWOAH";
                            createJSONData.EntityName = "WorkOrderApprovalHistory";
                            createJSONData.JSONEntityData = data;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(orderNumber) {
                                    console.log("Result==>", orderNumber);
                                    orderNumberTF.setValue(orderNumber);
                                    createNewWorkOrder.setEnabled(true);
                                    serverResponse.setText("Work Order Approval History Object Created : " + orderNumber);
                                    createNewWorkOrder.setEnabled(false);
                                    submitWorkOrder.setEnabled(true);
                                    approveWorkOrder.setEnabled(true);
                                    requestChanges.setEnabled(true);
                                    refreshWOAH();
                                }
                            });
                        } else {
                            mbox("ERROR", "Entered Lot Quantity Exceeded", "The entered Lot Quantity " + quantityTF.getValue() + " exceeded configured Serialize Lot Quantity of " + ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity + ".So please modify Lot Quantity or uncheck Serialize Lot CheckBox.");
                        }
                    } else {
                        createNewWorkOrder.setEnabled(false);
                        var partValue = partDropBox.getValue();
                        var partArray = partValue.split("__");
                        var bomValue = bomNameTF.getValue();
                        var bomArray = bomValue.split("__");
                        var workflowValue = workflowNameTF.getValue();
                        var data = {};
                        var createJSONData = {};
                        data.PartName = partArray[0];
                        data.PartRevision = partArray[1];
                        data.partType = partType;
                        data.BomName = bomArray[0];
                        data.PlanOrder = planDropBox.getValue();
                        data.BomRevision = bomArray[1];
                        data.WorkflowName = workflowValue;
                        data.LotQuantity = parseInt(quantityTF.getValue());
                        data.Originator = sessionUserId;
                        data.SpecificationName = spObject.SpecificationName;
                        data.ProductionLineName = spObject.ProductionLineObject.ProductionLineName;
                        data.Status = "CREATED";
                        createJSONData.cmd = "CreateWOAH";
                        createJSONData.EntityName = "WorkOrderApprovalHistory";
                        createJSONData.JSONEntityData = data;
                        createJSONData.schemaName = schemaPackName;
                        createJSONData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(createJSONData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(orderNumber) {
                                console.log("Result==>", orderNumber);
                                orderNumberTF.setValue(orderNumber);
                                createNewWorkOrder.setEnabled(true);
                                serverResponse.setText("Work Order Approval History Object Created : " + orderNumber);
                                disabled();
                                refreshWOAH();
                            }
                        });
                    }
                }
            } else {
                serverResponse.setText("Seleted Part or Linked Bom not valid/Lot Quantity is null");
                submitWorkOrder.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(false);
            }
        }

        function submitWorkOrders() {
        	if(verifyInputField()){
            if (gobalOrderNumber != null) {
                submitWorkOrder.setEnabled(false);
                var createJSONData = {};
                createJSONData.cmd = "SubmitWOAH";
                createJSONData.OrderNumber = orderNumberTF.getValue();
                createJSONData.PlanOrder = globalPlanOrder;
                createJSONData.Status = "WAITING_FOR_APPROVAL";
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                if(status=="REQUESTED_FOR_CHANGES"){
					createJSONData.lotquantity =parseInt(quantityTF.getValue());
					createJSONData.finalvalue =parseInt(finalvalue);
					}else{
						createJSONData.lotquantity ="";
						createJSONData.finalvalue ="";
						
					}
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    async: false,
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(orderNumber) {
                        refreshWOAH();
                        serverResponse.setText("Work Order Submitted for Approval : " + orderNumber);
                        console.log(globalPlanOrder);
                        planDropBox.removeAllItems();
                        planDropBox.addItem(new sap.ui.core.ListItem({
                            text: globalPlanOrder
                        }));
                        planDropBox.setValue(globalPlanOrder);
                        disabled();
                    }
                });
            } else {
                serverResponse.setText("Please Select Work Order and Continue.");
            }
        	}
        }
        var woahCols = {
            "cols": [{
                "ColumnName": "OrderNumber",
                "BindingAttribute": "OrderNumber",
                "width": "70px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartName",
                "width": "70px"
            }, {
                "ColumnName": "PartRevision",
                "BindingAttribute": "PartRevision",
                "width": "70px"
            }, {
                "ColumnName": "PlannedOrderNumber",
                "BindingAttribute": "PlannedOrderNumber/PlanOrderNumber",
                "width": "70px"
            }, {
                "ColumnName": "Description",
                "BindingAttribute": "PlannedOrderNumber/Description",
                "width": "70px"
            }, {
                "ColumnName": "Shift",
                "BindingAttribute": "PlannedOrderNumber/Shift",
                "width": "70px"
            }, {
                "ColumnName": "Factory",
                "BindingAttribute": "PlannedOrderNumber/FactoryKey/FactoryName",
                "width": "70px"
            }, {
                "ColumnName": "Customer",
                "BindingAttribute": "PlannedOrderNumber/CustomerKey/CustomerName",
                "width": "70px"
            }, {
                "ColumnName": "Originator",
                "BindingAttribute": "Originator",
                "width": "60px"
            }, {
                "ColumnName": "Approver",
                "BindingAttribute": "Approver",
                "width": "60px"
            }, {
                "ColumnName": "CreationTime",
                "BindingAttribute": "CreationTime",
                "width": "120px"
            }, {
                "ColumnName": "ModifiedTime",
                "BindingAttribute": "ModifiedTime",
                "width": "120px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "150px"
            }]
        };
        var woahHistoryCols = {
            "cols": [{
                "ColumnName": "OrderNumber",
                "BindingAttribute": "OrderNumber",
                "width": "70px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartName",
                "width": "70px"
            }, {
                "ColumnName": "PartRevision",
                "BindingAttribute": "PartRevision",
                "width": "70px"
            }, {
                "ColumnName": "Originator",
                "BindingAttribute": "Originator",
                "width": "60px"
            }, {
                "ColumnName": "Approver",
                "BindingAttribute": "Approver",
                "width": "60px"
            }, {
                "ColumnName": "PlannedOrderNumber",
                "BindingAttribute": "PlannedOrderNumber/PlanOrderNumber",
                "width": "70px"
            }, {
                "ColumnName": "Description",
                "BindingAttribute": "PlannedOrderNumber/Description",
                "width": "70px"
            }, {
                "ColumnName": "Shift",
                "BindingAttribute": "PlannedOrderNumber/Shift",
                "width": "70px"
            }, {
                "ColumnName": "Factory",
                "BindingAttribute": "PlannedOrderNumber/FactoryKey/FactoryName",
                "width": "70px"
            }, {
                "ColumnName": "Customer",
                "BindingAttribute": "PlannedOrderNumber/CustomerKey/CustomerName",
                "width": "70px"
            }, {
                "ColumnName": "CreationTime",
                "BindingAttribute": "CreationTime",
                "width": "120px"
            }, {
                "ColumnName": "ModifiedTime",
                "BindingAttribute": "ModifiedTime",
                "width": "120px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "80px"
            }, {
                "ColumnName": "CurrentOperationName",
                "BindingAttribute": "CurrentOperationName",
                "width": "70px"
            }]
        };
        var woahModel = new sap.ui.model.json.JSONModel();
        var woahPlanTable = new sap.ui.table.DataTable({
            title: "Pending Work Orders",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var woahHistoryModel = new sap.ui.model.json.JSONModel();
        var woahHistoryTable = new sap.ui.table.DataTable({
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var showHistory = new sap.ui.commons.Button({
            text: "Show History",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: showWOHistory
        });
        var refreshData = new sap.ui.commons.Button({
            text: "Refresh",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                Refresh();
                partDropBox.setValue("");
                orderNumberTF.setValue("");
                quantityTF.setValue("");
                serverResponse.setText("");
                woahPlanTable.clearSelection();
                consumptionPlanTable.unbindRows();
                workCenterEquipmentTable.unbindRows();
                planDropBox.removeAllItems();
                disableButtons();
            }
        });

        function disableButtons() {
            createNewWorkOrder.setEnabled(false);
            submitWorkOrder.setEnabled(false);
            approveWorkOrder.setEnabled(false);
            requestChanges.setEnabled(false);
        }
        var searchLabel = new sap.ui.commons.Label({
            text: "Search Work Order:",
        });
        // this function is use to search result.
        var oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    if ((filterValue.substring(0, 2) !== 'FG') || (filterValue.substring(0, 2) !== 'SF')) {
                        mbox("Information", "", "Please Search Valid Work Order");
                        return false;
                    }
                    refreshWOHistory("%" + filterValue + "%");
                } else {
                    refreshWOHistory('%FG%');
                }
            },
            suggest: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                console.log('Filter Value -->' + filterValue.substring(0, 2));
                if (filterValue.length > 1) {
                    if ((filterValue.substring(0, 2) !== 'FG') && (filterValue.substring(0, 2) !== 'SF')) {
                        //mbox("Information","","Please Search Valid Work Order");
                        console.log('Filter Value does not start with SFG OR FG ');
                        return false;
                    }
                    if (filterValue != "") {
                        refreshWOHistory("%" + filterValue + "%");
                    }
                } else if (filterValue.length > 0) {
                    refreshWOHistory('%FG%');
                }
            }
        });
        var woHistoryDialog = new sap.ui.commons.Dialog();
        woHistoryDialog.setModal(true);
        woHistoryDialog.setKeepInWindow(true);
        woHistoryDialog.setTitle("Work Order Approval History");
        woHistoryDialog.setWidth("1120px");
        woHistoryDialog.setHeight("420px");
        woHistoryDialog.setAutoClose(true);
        woHistoryDialog.addButton(buttonClose);
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 2,
            widths: ['180px', '900px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitStatusCellMLC.setColSpan(2);
        unitStatusCellMLC.addContent(woahHistoryTable);
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC1.setColSpan(1);
        serverResponseMLC1.addContent(ServerResponse);
        oLayoutSearch.createRow(unitStatusCellMLC);
        oLayoutSearch.createRow(serverResponseMLC1);
        woHistoryDialog.addContent(oLayoutSearch);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        woHistoryDialog.setDefaultButton(buttonClose);

        function showWOHistory() {
            refreshWOHistory('%FG%');
            woHistoryDialog.open();
        }
        woahPlanTable.attachRowSelect(function(event) {
        	showWorkflow.setEnabled(true);
            availablePlannedQty.setVisible(false);
            createNewWorkOrder.setEnabled(true);
            submitWorkOrder.setEnabled(true);
            approveWorkOrder.setEnabled(true);
            requestChanges.setEnabled(true);
            var selectedRowIndex = event.getParameter("rowContext");
            var orderNumber = woahModel.getProperty("OrderNumber", selectedRowIndex);
            sequenceId = woahModel.getProperty("SequenceId", selectedRowIndex);
            var PlanorderNumber = woahModel.getProperty("PlannedOrderNumber/PlanOrderNumber", selectedRowIndex);
            var StatusData = woahModel.getProperty("Status", selectedRowIndex);
            status=woahModel.getProperty("Status",selectedRowIndex);
            console.log('jeeva' + StatusData);
            if (StatusData == "CREATED") {
                createNewWorkOrder.setEnabled(false);
                submitWorkOrder.setEnabled(true);
                approveWorkOrder.setEnabled(false);
                requestChanges.setEnabled(true);
                serverResponse.setText("");
            } else if (StatusData == "WAITING_FOR_APPROVAL") {
                createNewWorkOrder.setEnabled(false);
                submitWorkOrder.setEnabled(false);
                requestChanges.setEnabled(true);
                approveWorkOrder.setEnabled(true);
                serverResponse.setText("");
            } else if (StatusData == "REQUESTED_FOR_CHANGES") {
                createNewWorkOrder.setEnabled(false);
                submitWorkOrder.setEnabled(true);
                requestChanges.setEnabled(false);
                approveWorkOrder.setEnabled(false);
                serverResponse.setText("");
            }
            if (selectedRowIndex != -1) {
                planflag = true;
                planDropBox.removeAllItems();
                planDropBox.addItem(new sap.ui.core.ListItem({
                    text: PlanorderNumber
                }));
                planDropBox.setValue(PlanorderNumber);
            } else {
                planflag = false;
            }
            planDropBox.setValue(PlanorderNumber);
            if (orderNumber != null) {
                orderNumberTF.setValue(orderNumber);
                gobalOrderNumber = orderNumber;
                globalPlanOrder = woahModel.getProperty("PlannedOrderNumber/PlanOrderNumber", selectedRowIndex);
                console.log("Current Order Number and its SequenceId= " + orderNumber + "," + sequenceId);
                partDropBox.setValue(woahModel.getProperty("PartName", selectedRowIndex) + "__" + woahModel.getProperty("PartRevision", selectedRowIndex))
                quantityTF.setValue(woahModel.getProperty("LotQuantity", selectedRowIndex))
                lotquantity=woahModel.getProperty("LotQuantity",selectedRowIndex);
										
                try {
                    if (planflag) getData1();
                } catch (e) {}
            }
            getLotAvblQty();
        });

        function refreshWOAH() {
            woahPlanTable.clearSelection();
            woahPlanTable.unbindRows();
            var viewData = null;
            gobalOrderNumber = null;
            if (IS_WOAPPROVER && IS_WOCREATOR) {
                viewData = {};
                viewData.Condition = [{
                    ColumnName: "Status",
                    Value: ["REQUESTED_FOR_CHANGES", "CREATED", "WAITING_FOR_APPROVAL"],
                    ConType: "and"
                }, {
                    ColumnName: "OrderNumber",
                    Value: ["%FG%"],
                    ConType: "like"
                }];
                viewData.EntityName = "WorkOrderApprovalStatus";
            } else if (IS_WOAPPROVER) {
                viewData = {};
                viewData.Condition = [{
                    ColumnName: "Status",
                    Value: ["WAITING_FOR_APPROVAL"]
                }];
                viewData.EntityName = "WorkOrderApprovalStatus";
                woahPlanTable.setTitle("Pending Work Orders for Approval");
            } else if (IS_WOCREATOR) {
                viewData = {};
                viewData.Condition = [{
                    ColumnName: "Status",
                    Value: ["REQUESTED_FOR_CHANGES", "CREATED", ]
                }];
                viewData.EntityName = "WorkOrderApprovalStatus";
                woahPlanTable.setTitle("Pending Work Orders for Submission");
            }
            viewData.Projection = {
                SequenceId: true,
                OrderNumber: true,
                PartName: true,
                LotQuantity: true,
                PartRevision: true,
                Approver: true,
                CreationTime: true,
                ModifiedTime: true,
                Status: true,
                Originator: true,
                PlannedOrderNumber: {
                    PlanOrderNumber: true,
                    Description: true,
                    Shift: true,
                    FactoryKey: {
                        FactoryName: true
                    },
                    CustomerKey: {
                        CustomerName: true
                    }
                }
            };
            viewData.OrderBy = [{
                ColumnName: "CreationTime",
                Desc: true
            }];
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }, {
                ColumnName: "ModifiedTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            if (viewData != null) {
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    async: false,
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data != "") {
                            woahModel.setData({
                                rows: data,
                                woahItems: woahCols
                            });
                            woahPlanTable.setModel(woahModel);
                            woahPlanTable.bindAggregation("columns", "/woahItems/cols", function(sId, oContext) {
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
                            woahPlanTable.bindRows("/rows");
                        }
                    }
                });
            }
        }

        function refreshWOHistory(filterValue) {
            var viewData = {};
            viewData.EntityName = "WorkOrderApprovalHistory";
            if (filterValue != undefined && filterValue != null) {
                viewData.Condition = [{
                    ColumnName: "OrderNumber",
                    Value: filterValue,
                    ConType: "like"
                }];
            } else {
                if (gobalOrderNumber == null) {} else {
                    viewData.Condition = [{
                        ColumnName: "OrderNumber",
                        Value: gobalOrderNumber
                    }];
                }
            }
            viewData.Projection = {
                SequenceId: true,
                OrderNumber: true,
                PartName: true,
                PartRevision: true,
                Approver: true,
                CreationTime: true,
                ModifiedTime: true,
                Status: true,
                Originator: true,
                CurrentOperationName: true,
                PlannedOrderNumber: {
                    PlanOrderNumber: true,
                    Description: true,
                    Shift: true,
                    FactoryKey: {
                        FactoryName: true
                    },
                    CustomerKey: {
                        CustomerName: true
                    }
                }
            };
            viewData.OrderBy = [{
                ColumnName: "CreationTime",
                Desc: true
            }];
            viewData.TimeZone = [{
                ColumnName: "CreationTime"
            }, {
                ColumnName: "ModifiedTime"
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
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data != "") {
                        ServerResponse.setText("");
                        woahHistoryModel.setData({
                            rows: data,
                            woahItems: woahHistoryCols
                        });
                        woahHistoryTable.setModel(woahHistoryModel);
                        woahHistoryTable.bindAggregation("columns", "/woahItems/cols", function(sId, oContext) {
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
                        woahHistoryTable.bindRows("/rows");
                    } else {
                        ServerResponse.setText("Invalid Order Number.");
                        console.log("Invalid OrderNumber.");
                    }
                }
            });
        }
        refreshWOAH();
        /** ******************Approvel Code******************* */
        function approverWOAH() {
            //alert("in approverWOAH");
            if (gobalOrderNumber != null) {
                if (serAllowedCB.getChecked()) {
                    if (parseInt(quantityTF.getValue()) <= ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity) {
                        approveWorkOrder.setEnabled(false);
                        var createJSONData = {};
                        createJSONData.cmd = "ApproveWOAH";
                        createJSONData.OrderNumber = orderNumberTF.getValue();
                        createJSONData.PlanOrder = globalPlanOrder;
                        createJSONData.Status = "APPROVED";
                        createJSONData.Approver = sessionUserId;
                        createJSONData.Serialized = serAllowedCB.getChecked();
                        createJSONData.ContextId = CONTEXT_OBJECT.ContextId;
                        createJSONData.schemaName = schemaPackName;
                        createJSONData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(createJSONData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(orderNumber) {
                                approveWorkOrder.setEnabled(true);
                                refreshWOAH();
                                serverResponse.setText("Work Order Approved : " + orderNumber);
                                disabled();
                            }
                        });
                    } else {
                        mbox("ERROR", "Entered Lot Quantity Exceeded", "The entered Lot Quantity " + quantityTF.getValue() + " exceeded configured Serialize Lot Quantity of " + ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity + ".So please modify Lot Quantity or uncheck Serialize Lot CheckBox.");
                    }
                } else {
                    approveWorkOrder.setEnabled(false);
                    var createJSONData = {};
                    createJSONData.cmd = "ApproveWOAH";
                    createJSONData.OrderNumber = orderNumberTF.getValue();
                    createJSONData.PlanOrder = globalPlanOrder;
                    createJSONData.Status = "APPROVED";
                    createJSONData.Approver = sessionUserId;
                    createJSONData.Serialized = serAllowedCB.getChecked();
                    createJSONData.ContextId = CONTEXT_OBJECT.ContextId;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(orderNumber) {
                            approveWorkOrder.setEnabled(true);
                            
                            // ********* Order Request Layout added Start**************//
                            if (orderNumber != null && orderNumber != "order is null") {
                                RequstLayout.removeAllRows();
                                RequestDialog.setTitle(" Order Request Enter Form");
                                RequstLayout.createRow(PlanNumberLabel, PlanNumberTF);
                                RequstLayout.createRow(WoNumberLabel, WoNumberTF);
                                RequstLayout.createRow(LotNumberLabel, LotNumberTF);
                                RequstLayout.createRow(QuantityLabel, QuantityNumberTF);
                                RequstLayout.createRow(SizeLabel, SizeNumberTF);
                                RequstLayout.createRow(saveCmt, buttonClose);
                                WoNumberTF.setValue(orderNumberTF.getValue());
                                PlanNumberTF.setValue(planDropBox.getValue());
                                var ordervalue = orderNumber.split(" ")[6];
                                LotNumberTF.setValue(ordervalue);
                                RequestDialog.open();
                                getDataCollectionComments();
                                refreshData.firePress();
                                serverResponse.setText("Work Order Approved : " + orderNumber);
								disableButtons();
                            } else {
                                sap.ui.commons.MessageBox.alert("Selected work order LOT is Not created : :" + orderNumber);
                            }
                            // ********* Order Request Layout added End**************//
                            refreshWOAH();
                        }
                    });
                }
            } else {
                serverResponse.setText("Please Select Work Order and Continue.");
            }
            disableButtons();
        }

        function requestChangesWOAH() {
            if (gobalOrderNumber != null) {
                requestChanges.setEnabled(false);
                var createJSONData = {};
                createJSONData.cmd = "SubmitWOAH";
                createJSONData.OrderNumber = orderNumberTF.getValue();
                createJSONData.PlanOrder = globalPlanOrder;
                createJSONData.Status = "REQUESTED_FOR_CHANGES";
                createJSONData.Approver = sessionUserId;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdatePlanWorkOrderService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(orderNumber) {
                        refreshWOAH();
                        serverResponse.setText("Work Order Sent for Changes : " + orderNumber);
                        console.log(globalPlanOrder);
                        planDropBox.removeAllItems();
                        planDropBox.addItem(new sap.ui.core.ListItem({
                            text: globalPlanOrder
                        }));
                        planDropBox.setValue(globalPlanOrder);
                        disableButtons();
                    }
                });
            } else {
                serverResponse.setText("Please Select Work Order and Continue.");
            }
        }
        var approveWorkOrder = new sap.ui.commons.Button({
            text: "Approve WorkOrder",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: approverWOAH
        });
        var requestChanges = new sap.ui.commons.Button({
            text: "Request For Changes",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: requestChangesWOAH
        });
        var showWorkflow = new sap.ui.commons.Button({
            text: "Show Workflow",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                initializeDialogBox1();
            }
        });
        // this function is use to initialize DialogBox.
        function initializeDialogBox1() {
            var editorDialog1 = new sap.ui.commons.Dialog();
            editorDialog1.setModal(true);
            editorDialog1.setKeepInWindow(true);
            editorDialog1.setModal(false);
            editorDialog1.setResizable(true);
            editorDialog1.setTitle("Workflow [ " + workflowNameTF.getValue() + " ]");
            editorDialog1.setWidth("98%");
            editorDialog1.setHeight("98%");
            editorDialog1.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            editorDialog1.addButton(buttonClose);
            editorDialog1.setDefaultButton(buttonClose);
            editorDialog1.removeAllContent();
            var editorHTML1 = new sap.ui.core.HTML({
                content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom1.html?workflowName=' + workflowNameTF.getValue() + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
            });
            editorDialog1.addContent(editorHTML1);
            editorDialog1.open();
        }
        /** ********************Comments***************************** */
        var commentsDialog = new sap.ui.commons.Dialog({
            modal: true
        });
        commentsDialog.setModal(true);
        commentsDialog.setKeepInWindow(true);
        commentsDialog.setWidth("550px");
        commentsDialog.setHeight("320px");
        commentsDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                commentsDialog.close();
            }
        });
        commentsDialog.setDefaultButton(buttonClose);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        // creating layout for data collection.
        var commentsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        commentsDialog.addContent(commentsLayout);
        var cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '450px'
        });
        var cmtValueText = new sap.ui.commons.TextArea({
            tooltip: 'Overall Comments',
            width: '450px',
            height: '150px'
        });
        cmtValueText.setEnabled(false);
        var saveCmt = new sap.ui.commons.Button({
            text: "Save Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (cmtText.getValue().trim() != null && cmtText.getValue().trim() != "") createComments();
                else commentResponse.setText(" Please Enter Comments");
            }
        });
        var commentResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        var commentsButton = new sap.ui.commons.Button({
            text: "Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (sequenceId != null) {
                    commentsLayout.removeAllRows();
                    commentsDialog.setTitle("Enter Your Comments");
                    var addCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                    commentsLayout.createRow(addCell.addContent(cmtValueText));
                    commentsLayout.createRow(addCell.addContent(cmtText));
                    commentsLayout.createRow(addCell.addContent(saveCmt));
                    commentsLayout.createRow(addCell.addContent(buttonClose));
                    commentsLayout.createRow(addCell.addContent(commentResponse));
                    cmtValueText.setValue("");
                    commentResponse.setText("");
                    commentsDialog.open();
                    getDataCollectionComments();
                } else sap.ui.commons.MessageBox.alert("Please Select WorkOrder From Pending Items Table.");
            }
        });
        //******************************************************
        // Made it hidden to understand the functionality later
        commentsButton.setVisible(false);
        //******************************************************
        // this function is use to create comments
        function createComments() {
            if (sequenceId != null) {
                var newcommentssave = cmtText.getValue().trim();
                var contextId = CONTEXT_OBJECT.ContextId;
                var commentsData = {};
                var createJSONData = {};
                commentsData.SequenceId = sequenceId;
                commentsData.Comment = newcommentssave;
                commentsData.ContextId = contextId;
                createJSONData.JSONEntityData = commentsData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateWOComments.xsjs",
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
                        var enteredcomment = cmtValueText.getValue();
                        var append = sessionUserId.toString() + " [" + data + "] " + ": " + newcommentssave + "\n";
                        cmtValueText.setValue(append + "\n" + enteredcomment);
                        commentResponse.setText("Comments Sucessfully Saved");
                        cmtText.setValue("");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                        else commentResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
        /** ********************Request Generated Start***************************** */
        var RequestDialog = new sap.ui.commons.Dialog({
            modal: true
        });
        RequestDialog.setModal(true);
        RequestDialog.setKeepInWindow(true);
        RequestDialog.setWidth("550px");
        RequestDialog.setHeight("320px");
        RequestDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                RequestDialog.close();
            }
        });
        RequestDialog.setDefaultButton(buttonClose);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        // creating layout for data collection.
        var RequstLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '180px', '180px', '180px']
        });
        RequestDialog.addContent(RequstLayout);
        var PlanNumberLabel = new sap.ui.commons.Label({
            text: "Plan Order Number"
        });
        var PlanNumberTF = new sap.ui.commons.TextField({
            editable: false,
        });
        var WoNumberLabel = new sap.ui.commons.Label({
            text: "Work Order Number"
        });
        var WoNumberTF = new sap.ui.commons.TextField({
            editable: false,
        });
        var LotNumberLabel = new sap.ui.commons.Label({
            text: "LOT Number"
        });
        var LotNumberTF = new sap.ui.commons.TextField({
            editable: false,
        });
        var QuantityLabel = new sap.ui.commons.Label({
            text: "Mold Quantity",
            required: true,
        });
        var QuantityNumberTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                quantityValue = false;
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_214_INTEGER)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Quantity", ValidationMessages.ATA_009_NUMERIC);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    quantityValue = true;
                }
            }
        });
        var SizeLabel = new sap.ui.commons.Label({
            text: "Size",
            required: true,
        });
        var SizeNumberTF = new sap.ui.commons.TextField({
            editable: true,
        });
        var saveCmt = new sap.ui.commons.Button({
            text: "Save Request",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (QuantityNumberTF.getValue().trim() != null && QuantityNumberTF.getValue().trim() != "") {
                    if (SizeNumberTF.getValue().trim() != null && SizeNumberTF.getValue().trim() != "") {
                        if (verifyInputFieldValues()) {
                            orderRequest();
                        }
                    } else {
                        mbox("ERROR", "Size", ValidationMessages.ATA_0016_EMPTY);
                    }
                } else {
                    mbox("ERROR", "Mold Quantity", ValidationMessages.ATA_0016_EMPTY);
                }
            }
        });
        var commentResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });

        function verifyInputFieldValues() {
            if (QuantityNumberTF.getValue() == '' || QuantityNumberTF.getValue() == null || QuantityNumberTF.getValue() == undefined) {
                QuantityNumberTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Mold Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!quantityValue) {
                QuantityNumberTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Quantity", ValidationMessages.ATA_009_NUMERIC);
                return false;
            } else if (SizeNumberTF.getValue().trim() == '' || SizeNumberTF.getValue() == null || SizeNumberTF.getValue() == undefined) {
                SizeNumberTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Mold Size", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }

        function orderRequest() {
            var createJSONData = {};
            var PlanOrderNumber = PlanNumberTF.getValue();
            var WorkOrderNumber = WoNumberTF.getValue();
            var LOTNumber = LotNumberTF.getValue();
            var Quantity = parseInt(QuantityNumberTF.getValue());
            var Size = SizeNumberTF.getValue();
            createJSONData.PlanOrderNumber = PlanOrderNumber;
            createJSONData.WorkOrderNumber = WorkOrderNumber;
            createJSONData.LOTNumber = LOTNumber;
            createJSONData.Quantity = Quantity;
            createJSONData.Size = Size;
            //createJSONData.Approver = sessionUserId;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/InsertOrderRequestService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(orderNumber) {
                    requestChanges.setEnabled(true);
                    mbox("INFORMATION", "Order Request", " Order Request is created Successfully");
                    refreshWOAH();
                }
            });
            RequestDialog.close();
            QuantityNumberTF.setValue("");
            SizeNumberTF.setValue("");
            //closeDialog(oControlEvent)
        }
        /** ********************Request Generated End***************************** */
        // this function is use to get comments.
        function getDataCollectionComments() {
            cmtValueText.setValue("");
            var viewData1 = {};
            viewData1.EntityName = "WOApprovalComments";
            viewData1.Condition = [{
                ColumnName: "WOAH.SequenceId",
                Value: sequenceId
            }];
            viewData1.Projection = {
                Comment: true,
                CreationTime: true,
                ContextObj: {
                    EmployeeName: true
                }
            };
            viewData1.TimeZone = [{
                ColumnName: "CreationTime"
            }];
            viewData1.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(finalvalue) {
                    console.log("sample", finalvalue.length);
                    for (var i = 0; i < finalvalue.length; i++) {
                        console.log("finalvalue", finalvalue);
                        var enteredcomment = cmtValueText.getValue();
                        var datevalue = finalvalue[i].CreationTime;
                        var splittedValue = datevalue.split("T")[0];
                        var creationDate = new Date(splittedValue);
                        console.log(creationDate);
                        var append = finalvalue[i].ContextObj.EmployeeName + " [" + creationDate.toDateString() + "] " + ": " + finalvalue[i].Comment + "\n";
                        cmtValueText.setValue(append + "\n" + enteredcomment);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                    else commentResponse.setText("Invalid Service Name");
                },
            });
        }
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var consumptionPlanMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        consumptionPlanMLC.setColSpan(3);
        consumptionPlanMLC.addContent(consumptionPlanTable);
        var wcEqMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        wcEqMLC.setColSpan(3);
        wcEqMLC.addContent(workCenterEquipmentTable);
        var conetentMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentMLC.setColSpan(2);
        var layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '320px',
            columns: 2,
            widths: ['160px', '160px']
        });
        var availablePlannedQty = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        availablePlannedQty.setText("Planned Qty:  , Available Qty: ");
        availablePlannedQty.setVisible(false);
        layout1.createRow(partLabel, partDropBox);
        layout1.createRow(orderNumberLabel, orderNumberTF);
        layout1.createRow(planLabel, planDropBox);
        layout1.createRow(bomNameLabel, bomNameTF);
        layout1.createRow(spNameLabel, spNameTF);
        layout1.createRow(plNameLabel, plNameTF);
        layout1.createRow(workflowNameLabel, workflowNameTF);
        layout1.createRow(workflowNameLabel, workflowNameTF);
        layout1.createRow(serAllowedLable, serAllowedCB);
        layout1.createRow(quantityLable, quantityTF);
        conetentMLC.addContent(layout1);
        layout.createRow("", "", availablePlannedQty);
        layout.createRow(conetentMLC, consumptionPlanMLC, wcEqMLC);
        var woahMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        woahMLC.setColSpan(8);
        woahMLC.addContent(woahPlanTable);
        layout.createRow(woahMLC);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        if (IS_WOAPPROVER && IS_WOCREATOR) {
            layout.createRow(createNewWorkOrder, submitWorkOrder, approveWorkOrder, requestChanges, refreshData, commentsButton, showHistory, showWorkflow);
        } else if (IS_WOAPPROVER) {
            layout.createRow(approveWorkOrder, requestChanges, commentsButton, showHistory, showWorkflow);
        } else if (IS_WOCREATOR) {
            layout.createRow(createNewWorkOrder, submitWorkOrder, commentsButton, showHistory, showWorkflow);
        }
        disableButtons();
        return layout;
    }
});