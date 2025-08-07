sap.ui.jsview("com.atachi.base.designer.pbomitem.pbomitem_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.pbomitem.pbomitem_modification";
    },
    createContent: function(oController) {
		        var pbomItemNameCombo 		= null;
		        var pbomItemNameComboLabel 	= null;
		        var pbomIdLabel 			= null;
		        var pbomIdCombo 			= null;
		        var packingMaterialIdLabel	= null;
		        var packingMaterialIdCombo	= null;
		      
		        var UomLabel 				= null;
		        var workflowIdLabel 		= null;
		        var workflowIdCombo 		= null;
		        var workflowStepIdLabel 	= null;
		        var workflowStepIdCombo 	= null;
		        var plannedQtyLabel 		= null;
		        var plannedQtyTF 			= null;
		        var levelLabel 				= null;
		        var levelTF 				= null;
		        var sequenceLabel 			= null;
		        var sequenceTF 				= null;
		        var createPbomItemButton 	= null;
		        var deletePbomItemButton 	= null;
		        pbomNameFlag 				= true;
		        packingMaterialNameFlag 	= true;
		        pbomItemNameFlag 			= true;
		        UomFlag 					= true;
		        workflowNameFlag 			= true;
		        workflowStepNameFlag 		= true;
		        transactionIdFlag 			= true;
		        plannedQtyFlag 				= true;
		        OverageFlag 				= true;
		        consumtionOperationIdFlag 	= true;
		        sequenceFlag 				= true;
		        levelFlag 					= true;
		        createPbomItemComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != "PbomItem") {
		            pbomItemNameCombo.setValue(objectKeyGlobal);
		            try {
		                pbomItemNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                PbomItemName: objectKeyGlobal
		            };
		        }
		        
		        function createPbomItemComponents() {
		            pbomItemNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    pbomItemNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') mbox("ERROR", "PbomItem Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_179_PPBOMITEM_Name_MAX_LENGTH) mbox("ERROR", "PbomItem Name", ValidationMessages.ATA_0122_PPBOMITEM_NAME_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "PbomItem Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        pbomItemNameFlag = true;
		                        loadPbomItemNameCombo();
		                    }
		                }
		            });
		            
		            pbomItemNameCombo.setPlaceholder("Enter PbomItem");
		            pbomItemNameCombo.setTooltip("This field should be Alphabet or Numeric");
		            pbomItemNameCombo.setEditable(true);
		            pbomItemNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctPbomItems>PbomItemName}"
		            });
		            
		            pbomItemNameComboLabel = new sap.ui.commons.Label({
		                text: "Select or Enter PbomItem:",
		                required: true,
		                labelFor: "pbomItemNameCombo"
		            });
		            
		            pbomIdLabel = new sap.ui.commons.Label({
		                text: "Select Pbom :",
		                required: true,
		                labelFor: "pbomIdCombo"
		            });
		            
		            pbomIdCombo = new sap.ui.commons.DropdownBox();
		            pbomIdCombo.setEditable(true);
		            pbomIdCombo.setTooltip("Select Pbom");
		            
		            pbomIdCombo = new sap.ui.commons.DropdownBox({
		                change: function() {
		                    pbomNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Pbom Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_111_PPBOMITEM_Name_MAX_LENGTH) 
		                    	mbox("ERROR", "Pbom Name", ValidationMessages.ATA_0021_PPBOMITEM_NAME_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "Pbom Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        pbomNameFlag = true;
		                    }
		                }
		            });;
		            
		            pbomIdTemplate = new sap.ui.core.ListItem({
		                text: "{pbomCombine>PbomId}"
		            });
		            
		            packingMaterialIdLabel = new sap.ui.commons.Label({
		                text: "Primary Packing :",
		                required: true,
		                labelFor: "packingMaterialIdCombo"
		            });
		            
		            packingMaterialIdCombo = new sap.ui.commons.DropdownBox({
		            	change : function(){
		            		if(packingMaterialIdCombo.getValue()!="Select"){
		            			packingMaterialIdCombo.setValueState(sap.ui.core.ValueState.Success);
		            			return true;
		            		}
		            	}
		            });
		            
		            
		            
		            
		            packingMaterialIdCombo.setEditable(true);
		            packingMaterialIdCombo.setTooltip("Select Packing");
		            packingMaterialIdTemplate = new sap.ui.core.ListItem({
		                text: "{packingMaterialCombine>PackingMaterialId}"
		            });
		            
		            secondaryPackingLabel = new sap.ui.commons.Label({
		                text: "Secondary Packing :",
		                required: true,
		                labelFor: "secondaryPackingCombo"
		            });
		            
		            secondaryPackingCombo = new sap.ui.commons.DropdownBox({
	            		change : function(){
		            		if(secondaryPackingCombo.getValue()!="Select"){
		            			secondaryPackingCombo.setValueState(sap.ui.core.ValueState.Success);
		            			return true;
		            		}
		            	}
		            });
		            secondaryPackingCombo.setEditable(true);
		            secondaryPackingCombo.setTooltip("Select Packing");
		           
		            UomLabel = new sap.ui.commons.Label({
		                text: ""
		            });
		            
		            workflowIdLabel = new sap.ui.commons.Label({
		                text    : "Select Workflow ",
		                required: true,
		                labelFor: "workflowIdCombo"
		            });
		            
		            workflowIdCombo = new sap.ui.commons.DropdownBox({
		            	change : function (){
		            		if(workflowIdCombo.getValue()!="Select"){
		            			workflowIdCombo.setValueState(sap.ui.core.ValueState.Success);
		            			return true;
		            		}
		            	}
		            });
		            
		            workflowIdCombo.setEditable(true);
		            workflowIdCombo.setTooltip("Select Workflow");
		            workflowIdTemplate = new sap.ui.core.ListItem({
		                text: "{workflowCombine>workflowId}"
		            });
		            
		            workflowStepIdLabel = new sap.ui.commons.Label({
		                text: "Select Workflow Step :",
		                required: true,
		                labelFor: "workflowStepIdCombo"
		            });
		            
		            workflowStepIdCombo = new sap.ui.commons.DropdownBox();
		            workflowStepIdCombo.setTooltip("Select Work Flow Step");
		            workflowStepIdTemplate = new sap.ui.core.ListItem({
		                text: "{workflowStepCombine>workflowStepId}"
		            });
		            
		            plannedQtyLabel = new sap.ui.commons.Label({
		                text: "Enter Planned Qty:",
		                required: true,
		                labelFor: "plannedQtyTF"
		            });
		            
		            plannedQtyTF = new sap.ui.commons.TextField({
		                change: function() {
		                    var Plannedqty = plannedQtyTF.getValue().split("__");
		                    plannedQtyFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_113_PPBOMITEM_PLANNEDQTY_MAX_LENGTH) mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0023_PPBOMITEM_PLANNEDQRY_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_211_POINT)) mbox("ERROR", "PlannedQty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Planned Qty", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (parseFloat(currentValue) <= 0) mbox("ERROR", "Planned Qty", "Please Enter Planned Qty Greater than Zero");
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        plannedQtyFlag = true;
		                    }
		                }
		            });
		            
		            plannedQtyTF.setPlaceholder("Enter Planned Qty");
		            plannedQtyTF.setTooltip("This field must be Float");
		            sequenceLabel = new sap.ui.commons.Label({
		                text: "Enter Sequence:",
		                labelFor: "sequenceTF"
		            });
		            
		            //  this is use to create text field for Sequence.
		            sequenceTF = new sap.ui.commons.TextField({
		                change: function() {
		                    sequenceFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_115_PPBOMITEM_Sequence_MAX_LENGTH) mbox("ERROR", "Sequence", ValidationMessages.ATA_0026_PPBOMITEM_SEQUENCE_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Sequence", ValidationMessages.ATA_009_NUMERIC);
		                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Sequence", "Please Enter Sequence Greater than Zero");
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        sequenceFlag = true;
		                    }
		                }
		            });
		            
		            sequenceTF.setPlaceholder("Enter Sequence");
		            sequenceTF.setTooltip("This field must be Numeric");
		            levelLabel = new sap.ui.commons.Label({
		                text: "Enter Level:",
		                labelFor: "levelTF"
		            });
		            
		            levelTF = new sap.ui.commons.TextField({
		                change: function() {
		                    sequenceFlag     = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_115_PPBOMITEM_Level_MAX_LENGTH) mbox("ERROR", "Level", ValidationMessages.ATA_0027_PPBOMITEM_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Level", ValidationMessages.ATA_009_NUMERIC);
		                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        sequenceFlag = true;
		                    }
		                }
		            });
		            
		            levelTF.setPlaceholder("Enter Level");
		            levelTF.setTooltip("This field must be Numeric");
		            
		            createPbomItemButton = new sap.ui.commons.Button({
		                text: "Add / Modify PbomItem",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: createPbomItem
		            });
		            
		            createPbomItemButton = new sap.ui.commons.Button({
		                text : "Add / Modify PbomItem",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: function() {
		                    var pbom = pbomIdCombo.getValue();
		                    var packing = packingMaterialIdCombo.getValue();
		                    var secondaryPacking = secondaryPackingCombo.getValue();
		                    var workflow = workflowIdCombo.getValue();
		                    if (pbom.trim() == "Select") {
		                    	pbomIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", " Pbom ", "Please Select The Pbom");
		                        return false;
		                    } else if (packing.trim() == "Select") {
		                    	packingMaterialIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Primary Packing ", "Please Select The Primary Packing");
		                        return false;
		                    } else if (secondaryPacking.trim() == "Select") {
		                    	secondaryPackingCombo.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Secondary Packing ", "Please Select The Secondary Packing");
		                        return false;
		                    } else if (workflow.trim() == "Select") {
		                    	workflowIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Select Workflow ", "Please Select The Workflow");
		                        return false;
		                    } else {
		                        createPbomItem();
		                    }
		                }
		            });
		            
		            
		            deletePbomItemButton = new sap.ui.commons.Button({
		                text  : "Remove PbomItem",
		                style : sap.ui.commons.ButtonStyle.Accept,
		                press : deletePbomItem
		            });
		            
		            pbomItemNameCombo.attachChange(function() {
		                pbomItemChangeModel = new sap.ui.model.json.JSONModel();
		                clearFields();
		                selectedPbomItemName = pbomItemNameCombo.getValue();
		                console.log("selectedCombo-" + selectedPbomItemName);
		                singlePbomItemModel          = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData        = {};
		                oAttributeMapData.EntityName = "PbomItem";
		                oAttributeMapData.Condition  = [{
		                    ColumnName: "PbomItemName",
		                    Value: selectedPbomItemName
		                }];
		                oAttributeMapData.Projection = {
		                    PbomItemName: true,
		                    PlannedQty: true,
		                    Level: true,
		                    Sequence: true,
		                    PbomKey: {
		                        PbomName: true,
		                        PbomRevision: true
		                    },
		                    PartKey: {
		                        PackingMaterialName: true,
		                        PMUOM: true
		                    },
		                    SecondaryPartKey: {
		                        SecondaryPackingMaterialName: true,
		                        PMUOM: true
		                    },
		                    WorkflowKey: {
		                        WorkflowName: true
		                    },
		                    WorkflowStepKey: {
		                        SourceName: true
		                    }
		                };
		                oAttributeMapData.schemaName = schemaPackName;
		                oAttributeMapData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete    : function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success     : function(data) {
			                        if (data.length > 0) {
			                            console.log('pbomItemModel-' + data);
			                            pbomItemChangeModel.setData({
			                                PbomItemValues: data[0]
			                            });
			                            console.log('pbomItemChangeModel-' + pbomItemChangeModel.getJSON());
			                            sap.ui.getCore().setModel(pbomItemChangeModel, "pbomItemChangeModel");
			                            pbomIdCombo.setValue(data[0].PbomKey.PbomName + "__" + data[0].PbomKey.PbomRevision);
			                            
			                            if (data[0].PartKey != null) {
			                                UomLabel.setText(data[0].PartKey.PMUOM);
			                                packingMaterialIdCombo.setValue(data[0].PartKey.PackingMaterialName);
			                                secondaryPackingCombo.setValue(data[0].SecondaryPartKey.SecondaryPackingMaterialName);
			                                try {
			                                    packingMaterialIdCombo.fireChange();
			                                    secondaryPackingCombo.fireChange();
			                                } catch (exception) {
			                                    console.log("Ignore this Message=" + exception.message);
			                                }
			                            }
			                            
			                            if (data[0].WorkflowKey) {
			                                workflowIdCombo.bindValue("pbomItemChangeModel>/PbomItemValues/WorkflowKey/WorkflowName");
			                                try {
			                                    workflowIdCombo.fireChange();
			                                } catch (exception) {
			                                    console.log("Ignore this Message=" + exception.message);
			                                }
			                            }
			                            workflowStepIdCombo.bindValue("pbomItemChangeModel>/PbomItemValues/WorkflowStepKey/SourceName");
			                            plannedQtyTF.bindValue("pbomItemChangeModel>/PbomItemValues/PlannedQty");
			                            levelTF.bindValue("pbomItemChangeModel>/PbomItemValues/Level");
			                            sequenceTF.bindValue("pbomItemChangeModel>/PbomItemValues/Sequence");
			                        } else {
			                            try {
			                                packingMaterialIdCombo.fireChange();
			                                secondaryPackingCombo.fireChange();
			                            } catch (exception) {
			                                console.log("Ignore this Message=" + exception.message);
			                            }
			                            try {
			                                workflowIdCombo.fireChange();
			                            } catch (exception) {
			                                console.log("Ignore this Message=" + exception.message);
			                            }
			                            plannedQtyTF.setValue("");
			                            levelTF.setValue("");
			                            sequenceTF.setValue("");
			                            pbomIdCombo.setValue("Select");
			                            packingMaterialIdCombo.setValue("Select");
			                            secondaryPackingCombo.setValue("Select");
			                            workflowIdCombo.setValue("Select");
			                        }
			                    }
		                 });
		            });
		            ServerResponse = new sap.ui.commons.TextView({
		                design: sap.ui.commons.TextViewDesign.H5
		            });
		        }
		
		        function clearFields() {
		                pbomIdCombo.removeAllItems();
		                packingMaterialIdCombo.removeAllItems();
		                secondaryPackingCombo.removeAllItems();
		                workflowIdCombo.removeAllItems();
		                workflowStepIdCombo.removeAllItems();
		            }
		        
		        function verifyInputField() {
		                if (!pbomItemNameFlag || pbomItemNameCombo.getValue() == '') {
		                    pbomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "PbomItem Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (pbomItemNameCombo.getValue().charAt("0") == " ") {
		                    pbomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "PbomItem Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!pbomNameFlag || pbomIdCombo.getValue() == '') {
		                    pbomIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "PackingMaterial Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!packingMaterialNameFlag || packingMaterialIdCombo.getValue() == '') {
		                    packingMaterialIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "PackingMaterial Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!packingMaterialNameFlag || secondaryPackingCombo.getValue() == '') {
		                    packingMaterialIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "PackingMaterial Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!workflowNameFlag || workflowIdCombo.getValue() == '') {
		                    workflowIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "work flow Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!workflowStepNameFlag || workflowStepIdCombo.getValue() == '') {
		                    workflowStepIdCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "workflow Step Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!plannedQtyFlag || plannedQtyTF.getValue() == '') {
		                    plannedQtyTF.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!plannedQtyFlag || parseFloat(plannedQtyTF.getValue()) <= 0) {
		                    plannedQtyTF.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "Planned Qty", "This field length must be lessthan or equal to 7 Number !");
		                    return false;
		                }
		                return true;
		            }
		        
		        function createPbomItem() {
		                var createJSONData = {};
		                var data = {};
		                var pbomItemName = pbomItemNameCombo.getValue().trim();
		                objectKeyGlobal = pbomItemName;
		                if (verifyInputField()) {
		                  
		                    var pbom_name = pbomIdCombo.getValue().split("__");
		                    console.log(pbom_name + "," + parseInt(pbom_name[1]));
		                    var oJSONEntityData = {
		                        SubEntity: "Pbom",
		                        Key: {
		                            PbomName: pbom_name[0],
		                            PbomRevision: parseInt(pbom_name[1])
		                        }
		                    };
		                    var oJSONEntityData1 = {
		                        SubEntity: "PackingMaterial",
		                        Key: {
		                            PackingMaterialName: packingMaterialIdCombo.getValue()
		                        }
		                    };
		                    var oJSONEntityData2 = {
		                        SubEntity: "SecondaryPackingMaterial",
		                        Key: {
		                            SecondaryPackingMaterialName: secondaryPackingCombo.getValue()
		                        }
		                    };
		                    var oJSONEntityData3 = {
		                        SubEntity: "Workflow",
		                        Key: {
		                            WorkflowName: workflowIdCombo.getValue()
		                        }
		                    };
		                    var oJSONEntityData4 = {
		                        SubEntity: "WorkflowStep",
		                        Key: {
		                            SourceName: workflowStepIdCombo.getValue()
		                        }
		                    };
		                    data.PbomItemName 		= pbomItemName;
		                    data.PbomKey 			= oJSONEntityData;
		                    data.PartKey 			= oJSONEntityData1;
		                    data.SecondaryPartKey 	= oJSONEntityData2;
		                    data.WorkflowKey 		= oJSONEntityData3;
		                    data.WorkflowStepKey 	= oJSONEntityData4;
		                    if (plannedQtyTF.getValue() != '') data.PlannedQty = parseFloat(plannedQtyTF.getValue());
		                    else data.PlannedQty = 0;
		                    if (sequenceTF.getValue() != '') data.Sequence = parseInt(sequenceTF.getValue());
		                    else data.Sequence = 0;
		                    if (levelTF.getValue() != '') data.Level = parseInt(levelTF.getValue());
		                    else data.Level = 0;
		                    createJSONData.EntityName = "PbomItem";
		                    createJSONData.SessionUser = sessionUserId;
		                    createJSONData.JSONEntityData = data;
		                    createJSONData.KeyData = {
		                        PbomItemName: pbomItemName
		                    };
		                    ENTITY_BASED_KEY = createJSONData.KeyData;
		                    
		                    createJSONData.schemaName = schemaPackName;
		                    createJSONData.cdsName    = cdsName;
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(createJSONData),
			                        dataType	: "json",
			                        beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                        complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                        success: function(response) {
			                            console.log("Result==>", response);
			                            ServerResponse.setText(JSON.stringify(response));
			                            refreshPbomItemNode();
			                        },error: function(response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        },
		                    });
		                } else {
		                    ServerResponse.setText("Please correct the input fields.");
		                }
		            }
		        
		        function deletePbomItem() {
		                var deleteJSONData 			= {};
		                var pbomItemName 			= pbomItemNameCombo.getValue();
		                objectKeyGlobal 			= pbomItemName;
		                deleteJSONData.EntityName 	= "PbomItem";
		                deleteJSONData.SessionUser 	= sessionUserId;
		                deleteJSONData.KeyData 		= {
		                    PbomItemName: pbomItemName
		                };
		                ENTITY_BASED_KEY = deleteJSONData.KeyData;
		                
		                deleteJSONData.schemaName = schemaPackName;
		                deleteJSONData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(deleteJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(response) {
			                        refreshPbomItemNode();
			                        pbomItemNameCombo.setValue("");
			                        packingMaterialIdCombo.setValue("");
			                        secondaryPackingCombo.setValue("");
			                        pbomIdCombo.setValue("");
			                        plannedQtyTF.setValue("");
			                        sequenceTF.setValue("");
			                        levelTF.setValue("");
			                        workflowIdCombo.setValue("");
			                        workflowStepIdCombo.setValue("");
			                        ServerResponse.setText("Object successfully Deleted");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		        function refreshPbomItemNode() {
		                var viewData 		= {};
		                viewData.EntityName = "PbomItem";
		                viewData.Projection = {
		                    PbomItemName: true
		                };
		                viewData.OrderBy = [{
		                    ColumnName: "PbomItemName",
		                    Desc: false
		                }];
		                viewData.schemaName = schemaPackName;
		                viewData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(viewData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        var pbomItemModel = new sap.ui.model.json.JSONModel();
			                        pbomItemModel.setData({
			                            pbomItemRows: response
			                        });
			                        sap.ui.getCore().setModel(pbomItemModel, "pbomItemModel");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		        
		        function loadPbomItemNameCombo() {
		                var oAttributeMapData 			= {};
		                oAttributeMapData.EntityName 	= "Pbom";
		                oAttributeMapData.Condition 	= {};
		                oAttributeMapData.Projection 	= {
		                    PbomName: true,
		                    PbomRevision: true
		                };
		                
		                oAttributeMapData.schemaName = schemaPackName;
		                oAttributeMapData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(data) {
			                    	
			                        var obj = {};
			                        obj.PbomName = "Select";
			                        data.splice(0, 0, obj);
			                        console.log("data issssss" + data.join());
			                        
			                        if (data != "") {
			                            pbomIdCombo.addItem(new sap.ui.core.ListItem({
			                                text: "Select"
			                            }));
			                            for (var i = 0; i < data.length; i++) {
			                                pbomIdCombo.addItem(new sap.ui.core.ListItem({
			                                    text: data[i].PbomName + "__" + data[i].PbomRevision
			                                }));
			                            }
			                        } else {}
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		                
		                
		                // Loading PackingMaterials
		                var oAttributeMapData_packingMaterial = {};
		                oAttributeMapData_packingMaterial.EntityName = "PackingMaterial";
		                oAttributeMapData_packingMaterial.Projection = {
		                    PackingMaterialName: true
		                };
		                
		                oAttributeMapData_packingMaterial.schemaName = schemaPackName;
		                oAttributeMapData_packingMaterial.cdsName    = cdsName;
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData_packingMaterial),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(data) {
			                    	
			                        var obj = {};
			                        obj.PackingMaterialName = "Select";
			                        data.splice(0, 0, obj);
			                        console.log("data issssss" + data.join());
			                        
			                        if (data != "") {
			                            for (var i = 0; i < data.length; i++) {
			                                packingMaterialIdCombo.addItem(new sap.ui.core.ListItem({
			                                    text: data[i].PackingMaterialName
			                                }));
			                                secondaryPackingCombo.addItem(new sap.ui.core.ListItem({
			                                    text: data[i].PackingMaterialName
			                                }));
			                            }
			                        } else {}
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		                
		                // loading WorkFlow
		                var oAttributeMapData_Wf 			= {};
		                oAttributeMapData_Wf.EntityName 	= "Workflow";
		                oAttributeMapData_Wf.Condition 		= {};
		                oAttributeMapData_Wf.Projection 	= {
		                    WorkflowName: true
		                };
		                
		                oAttributeMapData_Wf.schemaName = schemaPackName;
		                oAttributeMapData_Wf.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			:"/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData_Wf),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(data) {
			                    	
			                        var obj = {};
			                        obj.WorkflowName = "Select";
			                        data.splice(0, 0, obj);
			                        
			                        if (data != "") {
			                            for (var i = 0; i < data.length; i++) {
			                                workflowIdCombo.addItem(new sap.ui.core.ListItem({
			                                    text: data[i].WorkflowName
			                                }));
			                            }
			                        } else {}
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		                
		                // loading WorkFlow Step
		                workflowIdCombo.attachChange(function() {
		                    workflowStepIdCombo.removeAllItems();
		                    var oAttributeMapData_Wfs 			= {};
		                    oAttributeMapData_Wfs.EntityName 	= "WorkflowStep";
		                    oAttributeMapData_Wfs.Condition 	= [{
		                        ColumnName: "WorkflowNameParam.WorkflowName",
		                        Value: workflowIdCombo.getValue()
		                    }];
		                    oAttributeMapData_Wfs.Projection = {
		                        SourceName: true
		                    };
		                    
		                    oAttributeMapData_Wfs.schemaName = schemaPackName;
		                    oAttributeMapData_Wfs.cdsName    = cdsName;
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(oAttributeMapData_Wfs),
			                        dataType	: "json",
			                        beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                        complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                        success		: function(data) {
			                            if (data != "") {
			                                workflowStepIdCombo.removeAllItems();
			                                for (var i = 0; i < data.length; i++) {
			                                    workflowStepIdCombo.addItem(new sap.ui.core.ListItem({
			                                        text: data[i].SourceName
			                                    }));
			                                }
			                            } else {}
			                        },error: function(response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        }
		                    });
		                });
		            }
		          
		        function setLayouts() {
		            pbomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed: true,
		                width: '680px',
		                columns: 5,
		                widths: ['160px', '160px', '160px', '140px', '50px']
		            });
		            
		            pbomItemModificationLayout.createRow(pbomItemNameComboLabel, pbomItemNameCombo);
		            pbomItemModificationLayout.createRow(pbomIdLabel, pbomIdCombo);
		            pbomItemModificationLayout.createRow(packingMaterialIdLabel, packingMaterialIdCombo);
		            pbomItemModificationLayout.createRow(secondaryPackingLabel, secondaryPackingCombo);
		            
		            pbomItemModificationLayout.createRow(workflowIdLabel, workflowIdCombo);
		            pbomItemModificationLayout.createRow(workflowStepIdLabel, workflowStepIdCombo);
		            pbomItemModificationLayout.createRow(plannedQtyLabel, plannedQtyTF, UomLabel);
		            pbomItemModificationLayout.createRow(sequenceLabel, sequenceTF);
		            pbomItemModificationLayout.createRow(levelLabel, levelTF);
		            pbomItemModificationLayout.createRow(createPbomItemButton, deletePbomItemButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            pbomItemModificationLayout.createRow(serverResponseMLC);
		        }
		        	return pbomItemModificationLayout;
         }
  });
