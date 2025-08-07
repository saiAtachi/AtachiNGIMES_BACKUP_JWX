sap.ui.jsview("com.atachi.base.designer.bomitem.bomitem_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.bomitem.bomitem_modification";
    },
    createContent: function(oController) {
        var bomItemNameCombo 			= null;
        var bomItemNameComboLabel 		= null;
        var bomIdLabel 					= null;
        var bomIdCombo 					= null;
        var partIdLabel 				= null;
        var partIdCombo 				= null;
        var alternatePartIdLabel	    = null;
        var alternatePartIdCombo 		= null;
        var UomLabel 					= null;
        var workflowIdLabel 			= null;
        var workflowIdCombo 			= null;
        var workflowStepIdLabel 		= null;
        var workflowStepIdCombo 		= null;
        var plannedQtyLabel 			= null;
        var plannedQtyTF 				= null;
        var PharmaClassificationLabel 	= null;
        var PharmaClassificationIdCombo = null;
        var levelLabel 					= null;
        var levelTF 					= null;
        var OverageLabel 				= null;
        var overageTF 					= null;
        var sequenceLabel 				= null;
        var sequenceTF 					= null;
        var createBomItemButton 		= null;
        var deleteBomItemButton 		= null;
        bomNameFlag	 					= true;
        partNameFlag 					= true;
        bomItemNameFlag 				= true;
        alternateBomItemNameFlag 		= true;
        UomFlag 						= true;
        workflowNameFlag 				= true;
        workflowStepNameFlag 			= true;
        transactionIdFlag 				= true;
        PharmaClassificationFlag 		= true;
        plannedQtyFlag 					= true;
        OverageFlag 					= true;
        consumtionOperationIdFlag	    = true;
        sequenceFlag 					= true;
        levelFlag 						= true;
        createBomItemComponents();
        setLayouts();
        if (objectKeyGlobal != "BomItem") {
            bomItemNameCombo.setValue(objectKeyGlobal);
            try {
                bomItemNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                BomItemName: objectKeyGlobal
            };
        }
      
        function createBomItemComponents() {
            bomItemNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bomItemNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_111_BOMITEM_Name_MAX_LENGTH) mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0021_BOMITEM_NAME_LENGTH_MAX_ERROR);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomItemNameFlag = true;
                        loadBomItemNameCombo();
                    }
                }
            });
            bomItemNameCombo.setPlaceholder("Enter BomItem");
            bomItemNameCombo.setTooltip("This field should be Alphabet or Numeric");
            bomItemNameCombo.setEditable(true);
            bomItemNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctBomItems>BomItemName}"
            });
            bomItemNameComboLabel = new sap.ui.commons.Label({
                text	: "Select or Enter BomItem:",
                required: true,
                labelFor: "bomItemNameCombo"
            });
            bomIdLabel = new sap.ui.commons.Label({
                text	: "Select Bom :",
                required: true,
                labelFor: "bomIdCombo"
            });
            bomIdCombo = new sap.ui.commons.DropdownBox();
            bomIdCombo.setEditable(true);
            bomIdCombo.setTooltip("Select Bom");
           
            bomIdCombo = new sap.ui.commons.DropdownBox({
                change: function() {
                    bomNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomNameFlag = true;
                    }
                }
            });;
            bomIdTemplate = new sap.ui.core.ListItem({
                text: "{bomCombine>BomId}"
            });
            partIdLabel = new sap.ui.commons.Label({
                text	: "Select Part :",
                required: true,
                labelFor: "partIdCombo"
            });
            partIdCombo = new sap.ui.commons.DropdownBox();
            partIdCombo.setEditable(true);
            partIdCombo.setTooltip("Select Part");
            partIdTemplate = new sap.ui.core.ListItem({
                text: "{partCombine>PartId}"
            });
            alternatePartIdLabel = new sap.ui.commons.Label({
                text	: "Select Alternate Part :",
                required: true,
                labelFor: "alternatePartIdCombo"
            });
            alternatePartIdCombo = new sap.ui.commons.DropdownBox();
            alternatePartIdCombo.setEditable(true);
            alternatePartIdCombo.setTooltip("Select Alternate PartName");
            alternatePartIdTemplate = new sap.ui.core.ListItem({
                text: "{alternatePartCombine>alternatePartId}"
            });
            UomLabel = new sap.ui.commons.Label({
                text: ""
            });
            workflowIdLabel = new sap.ui.commons.Label({
                text	: "Select Workflow :",
                required: true,
                labelFor: "workflowIdCombo"
            });
            workflowIdCombo = new sap.ui.commons.DropdownBox();
            workflowIdCombo.setEditable(true);
            workflowIdCombo.setTooltip("Select Workflow");
            workflowIdTemplate = new sap.ui.core.ListItem({
                text: "{workflowCombine>workflowId}"
            });
            workflowStepIdLabel = new sap.ui.commons.Label({
                text	: "Select Workflow Step :",
                required: true,
                labelFor: "workflowStepIdCombo"
            });
            workflowStepIdCombo = new sap.ui.commons.DropdownBox();
            workflowStepIdCombo.setTooltip("Select Work Flow Step");
            workflowStepIdTemplate = new sap.ui.core.ListItem({
                text: "{workflowStepCombine>workflowStepId}"
            });
            PharmaClassificationLabel = new sap.ui.commons.Label({
                text	: "PharmaClassification :",
                required: true,
                labelFor: "PharmaClassificationIdCombo"
            });
            PharmaClassificationIdCombo = new sap.ui.commons.DropdownBox();
            PharmaClassificationIdCombo.setEditable(true);
            PharmaClassificationIdCombo.setTooltip("Select PharmaClassification Name");
            if (BomItemClassification != "") {
                PharmaClassificationIdCombo.addItem(new sap.ui.core.ListItem({
                    text: "Select"
                }));
                for (var i = 0; i < BomItemClassification.length; i++) {
                    PharmaClassificationIdCombo.addItem(new sap.ui.core.ListItem({
                        text: BomItemClassification[i]
                    }));
                }
            }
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
                    if (currentValue.length > ValidationLimits.ATA_113_BOMITEM_PLANNEDQTY_MAX_LENGTH) mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0023_BOMITEM_PLANNEDQRY_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_211_POINT)) mbox("ERROR", "PlannedQty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                    else if (parseFloat(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        plannedQtyFlag = true;
                    }
                }
            });
            plannedQtyTF.setPlaceholder("Enter Planned Qty");
            plannedQtyTF.setTooltip("This field must be Float");
            OverageLabel = new sap.ui.commons.Label({
                text	: "Overage%:",
                labelFor: "overageTF"
            });
            overageTF = new sap.ui.commons.TextField({
                change: function() {
                    OverageFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_169_BOMITEM_OverAge_MAX_LENGTH) mbox("ERROR", "Overage", ValidationMessages.ATA_0093_BOMITEM_OVERAGE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_211_POINT)) mbox("ERROR", "Overage", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Overage Greater than Zero");
                    else {
                        var plannedQty = parseFloat(plannedQtyTF.getValue());
                        var calculated = (plannedQty * parseFloat(currentValue)) / 100;
                        plannedQtyTF.setValue(calculated + plannedQty);
                        this.setValueState(sap.ui.core.ValueState.Success);
                        OverageFlag = true;
                    }
                }
            });
            overageTF.setPlaceholder("Overage");
            overageTF.setTooltip("This field must be Float value");
            sequenceLabel = new sap.ui.commons.Label({
                text	: "Enter Sequence:",
                labelFor: "sequenceTF"
            });
          
            sequenceTF = new sap.ui.commons.TextField({
                change: function() {
                    sequenceFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_115_BOMITEM_Sequence_MAX_LENGTH) mbox("ERROR", "Sequence", ValidationMessages.ATA_0026_BOMITEM_SEQUENCE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Sequence", ValidationMessages.ATA_009_NUMERIC);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        sequenceFlag = true;
                    }
                }
            });
            sequenceTF.setPlaceholder("Enter Sequence");
            sequenceTF.setTooltip("This field must be Numeric");
            levelLabel = new sap.ui.commons.Label({
                text	: "Enter Level:",
                labelFor: "levelTF"
            });
          
            levelTF = new sap.ui.commons.TextField({
                change: function() {
                    sequenceFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_115_BOMITEM_Level_MAX_LENGTH) mbox("ERROR", "Level", ValidationMessages.ATA_0027_BOMITEM_LEVEL_LENGTH_MAX_ERROR);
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
            createBomItemButton = new sap.ui.commons.Button({
                text : "Add / Modify BomItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    var AA = bomIdCombo.getValue();
                    var BB = partIdCombo.getValue();
                    var CC = workflowIdCombo.getValue();
                    var DD = PharmaClassificationIdCombo.getValue();
                    if (AA.trim() == "Select") {
                        mbox("INFORMATION", "Bom ", "Please Select The Bom");
                        return false;
                    } else if (BB.trim() == "Select") {
                        mbox("INFORMATION", "Part ", "Please Select The Part");
                        return false;
                    } else if (CC.trim() == "Select") {
                        mbox("INFORMATION", "Workflow ", "Please Select The Workflow");
                    } else if (DD.trim() == "Select") {
                        mbox("INFORMATION", "PharmaClassification ", "Please Select The PharmaClassification");
                    } else {
                        createBomItem();
                    }
                }
            });
           
            deleteBomItemButton = new sap.ui.commons.Button({
                text : "Remove BomItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteBomItem
            });
            partIdCombo.attachChange(function() {
                var selectedPartName = partIdCombo.getValue();
                console.log("selectedPartName-" + selectedPartName);
                var oAttributeMapData_Apart = {};
                oAttributeMapData_Apart.EntityName = "Part";
                oAttributeMapData_Apart.PartName = selectedPartName;
                oAttributeMapData_Apart.Condition = [{
                    ColumnName: "PartType",
                    Value: "COMPONENT",
                    ConType: "or"
                }, {
                    ColumnName: "PartType",
                    Value  : "RAW MATERIAL",
                    ConType: "or"
                }, {
                    ColumnName: "PartType",
                    Value  : "SEMI-FINISHED",
                    ConType: "or"
                }];
                oAttributeMapData_Apart.Projection = {
                    PartName	: true,
                    PartRevision: true,
                    UOM         : true
                };
                oAttributeMapData_Apart.schemaName = schemaPackName;
                oAttributeMapData_Apart.cdsName    = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/SelectAlternatePartByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData_Apart),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data.length !== 1) {
                            for (var i = 0; i < data.length; i++) {
                                var partNameValue = data[i].PartName + "__" + data[i].PartRevision;
                                if (partNameValue !== selectedPartName) {
                                    alternatePartIdCombo.addItem(new sap.ui.core.ListItem({
                                        text: partNameValue
                                    }));
                                }
                            }
                        } else {
                            mbox("INFO", "Alternate Part Not Available", "Alternate Part Not Available");
                        }
                    }
                });
            });
            //  this is use to load select bom item data.
            bomItemNameCombo.attachChange(function() {
                bomItemChangeModel = new sap.ui.model.json.JSONModel();
                clearFields();
                selectedBomItemName = bomItemNameCombo.getValue();
                console.log("selectedCombo-" + selectedBomItemName);
                singleBomItemModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "BomItem";
                oAttributeMapData.Condition = [{
                    ColumnName: "BomItemName",
                    Value: selectedBomItemName
                }];
                oAttributeMapData.Projection = {
                    BomItemName: true,
                    PlannedQty: true,
                    OverAge: true,
                    Level: true,
                    Sequence: true,
                    BomKey: {
                        BomName: true,
                        BomRevision: true
                    },
                    PartKey: {
                        PartName: true,
                        PartRevision: true,
                        UOM: true
                    },
                    AlternatePartKey: {
                        PartName: true,
                        PartRevision: true
                    },
                    Classification: true,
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
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        if (data.length > 0) {
                            console.log('bomItemModel-' + data);
                            bomItemChangeModel.setData({
                                BomItemValues: data[0]
                            });
                            console.log('bomItemChangeModel-' + bomItemChangeModel.getJSON());
                            sap.ui.getCore().setModel(bomItemChangeModel, "bomItemChangeModel");
                            bomIdCombo.setValue(data[0].BomKey.BomName + "__" + data[0].BomKey.BomRevision);
                            if (data[0].PartKey) {
                                UomLabel.setText(data[0].PartKey.UOM);
                                partIdCombo.setValue(data[0].PartKey.PartName + "__" + data[0].PartKey.PartRevision);
                                try {
                                    partIdCombo.fireChange();
                                } catch (exception) {
                                    console.log("Ignore this Message=" + exception.message);
                                }
                            }
                            alternatePartIdCombo.setValue(data[0].PartKey.PartName + "__" + data[0].PartKey.PartRevision);
                            if (data[0].WorkflowKey) {
                                workflowIdCombo.bindValue("bomItemChangeModel>/BomItemValues/WorkflowKey/WorkflowName");
                                try {
                                    workflowIdCombo.fireChange();
                                } catch (exception) {
                                    console.log("Ignore this Message=" + exception.message);
                                }
                            }
                            workflowStepIdCombo.bindValue("bomItemChangeModel>/BomItemValues/WorkflowStepKey/SourceName");
                            plannedQtyTF.bindValue("bomItemChangeModel>/BomItemValues/PlannedQty");
                            overageTF.bindValue("bomItemChangeModel>/BomItemValues/OverAge");
                            levelTF.bindValue("bomItemChangeModel>/BomItemValues/Level");
                            sequenceTF.bindValue("bomItemChangeModel>/BomItemValues/Sequence");
                            PharmaClassificationIdCombo.bindValue("bomItemChangeModel>/BomItemValues/Classification");
                        } else {
                            plannedQtyTF.setValue("");
                            overageTF.setValue("");
                            levelTF.setValue("");
                            sequenceTF.setValue("");
                            bomIdCombo.setValue("Select");
                            partIdCombo.setValue("Select");
                            workflowIdCombo.setValue("Select");
                            PharmaClassificationIdCombo.setValue("Select");
                        }
                    }
                });
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function clearFields() {
            bomIdCombo.removeAllItems();
            partIdCombo.removeAllItems();
            workflowIdCombo.removeAllItems();
            alternatePartIdCombo.removeAllItems();
            workflowStepIdCombo.removeAllItems();
        }
      
        function verifyInputField() {
            if (!bomItemNameFlag || bomItemNameCombo.getValue() == '') {
                bomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (bomItemNameCombo.getValue().charAt("0") == " ") {
                bomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!bomNameFlag || bomIdCombo.getValue() == '') {
                bomIdCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!partNameFlag || partIdCombo.getValue() == '') {
                partIdCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!alternateBomItemNameFlag || alternatePartIdCombo.getValue() == '') {
                alternatePartIdCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Alternate Part Name", "Alternate Part Name and Part Name are Same !");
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
            } else if (!plannedQtyFlag || plannedQtyTF.getValue().length > 7) {
                plannedQtyTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Planned Qty", "This field length must be lessthan or equal to 7 Number !");
                return false;
            }
            return true;
        }
       
        function createBomItem() {
            var createJSONData = {};
            var data = {};
            var bomItemName = bomItemNameCombo.getValue().trim();
            objectKeyGlobal = bomItemName;
            if (verifyInputField()) {
                var part_name = partIdCombo.getValue().split("__");
                var alternatepart_name = alternatePartIdCombo.getValue().split("__");
                var bom_name = bomIdCombo.getValue().split("__");
                console.log(bom_name + "," + parseInt(bom_name[1]));
                var oJSONEntityData = {
                    SubEntity: "Bom",
                    Key: {
                        BomName: bom_name[0],
                        BomRevision: parseInt(bom_name[1])
                    }
                };
                var oJSONEntityData1 = {
                    SubEntity: "Part",
                    Key: {
                        PartName: part_name[0],
                        PartRevision: parseInt(part_name[1])
                    }
                };
                var oJSONEntityData2 = {
                    SubEntity: "Part",
                    Key: {
                        PartName: alternatepart_name[0],
                        PartRevision: parseInt(alternatepart_name[1])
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
                var classification = PharmaClassificationIdCombo.getValue();
                if (classification !== "Solvent") {
                    data.WeightByWeight = parseFloat(plannedQtyTF.getValue());
                } else {
                    data.WeightByWeight = '';
                }
                data.Classification = classification;
                data.BomItemName = bomItemName;
                data.BomKey = oJSONEntityData;
                data.PartKey = oJSONEntityData1;
                if (alternatepart_name[0] != "" && alternatepart_name[1] != null) data.AlternatePartKey = oJSONEntityData2;
                data.WorkflowKey = oJSONEntityData3;
                data.WorkflowStepKey = oJSONEntityData4;
                if (plannedQtyTF.getValue() != '') data.PlannedQty = parseFloat(plannedQtyTF.getValue());
                else data.PlannedQty = 0;
                if (sequenceTF.getValue() != '') data.Sequence = parseInt(sequenceTF.getValue());
                else data.Sequence = 0;
                if (levelTF.getValue() != '') data.Level = parseInt(levelTF.getValue());
                else data.Level = 0;
                if (overageTF.getValue() != '') data.OverAge = parseFloat(overageTF.getValue());
                else data.OverAge = 0;
                createJSONData.EntityName = "BomItem";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    BomItemName: bomItemName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(createJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshBomItemNode();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
            refresh();
        }

        function refresh() {
            bomItemNameCombo.setValue("");
            bomIdCombo.setValue("");
            partIdCombo.setValue("");
            alternatePartIdCombo.setValue("");
            workflowIdCombo.setValue("");
            workflowStepIdCombo.setValue("");
            PharmaClassificationIdCombo.setValue("");
            plannedQtyTF.setValue("");
            overageTF.setValue("");
            sequenceTF.setValue("");
            levelTF.setValue("");
        }
       
        function deleteBomItem() {
            var deleteJSONData = {};
            var bomItemName = bomItemNameCombo.getValue();
            objectKeyGlobal = bomItemName;
            if (verifyInputField()) {
                deleteJSONData.EntityName = "BomItem";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    BomItemName: bomItemName
                };
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName    = cdsName;
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(deleteJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        refreshBomItemNode();
                        bomItemNameCombo.setValue("");
                        partIdCombo.setValue("");
                        bomIdCombo.setValue("");
                        alternatePartIdCombo.setValue("");
                        plannedQtyTF.setValue("");
                        sequenceTF.setValue("");
                        levelTF.setValue("");
                        workflowIdCombo.setValue("");
                        workflowStepIdCombo.setValue("");
                        ServerResponse.setText("Object successfully Deleted");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
      
        function refreshBomItemNode() {
            var viewData = {};
            viewData.EntityName = "BomItem";
            viewData.Projection = {
                BomItemName: true
            };
            viewData.OrderBy = [{
                ColumnName: "BomItemName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var bomItemModel = new sap.ui.model.json.JSONModel();
                    bomItemModel.setData({
                        bomItemRows: response
                    });
                    sap.ui.getCore().setModel(bomItemModel, "bomItemModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        
        function loadBomItemNameCombo() {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Bom";
            oAttributeMapData.Condition = {};
            oAttributeMapData.Projection = {
                BomName: true,
                BomRevision: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(oAttributeMapData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        bomIdCombo.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        for (var i = 0; i < data.length; i++) {
                            bomIdCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].BomName + "__" + data[i].BomRevision
                            }));
                        }
                    } else {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var oAttributeMapData_part = {};
            oAttributeMapData_part.EntityName = "Part";
            oAttributeMapData_part.Condition = [{
                ColumnName: "PartType",
                Value: "COMPONENT",
                ConType: "or"
            }, {
                ColumnName: "PartType",
                Value: "SEMI-FINISHED",
                ConType: "or"
            }, {
                ColumnName: "PartType",
                Value: "RAW MATERIAL",
                ConType: "or"
            }, ];
            oAttributeMapData_part.Projection = {
                PartName    : true,
                PartRevision: true
            };
            oAttributeMapData_part.schemaName = schemaPackName;
            oAttributeMapData_part.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(oAttributeMapData_part),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        partIdCombo.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        alternatePartIdCombo.removeAllItems();
                        for (var i = 0; i < data.length; i++) {
                            partIdCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].PartName + "__" + data[i].PartRevision
                            }));
                        }
                    } else {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var oAttributeMapData_Wf = {};
            oAttributeMapData_Wf.EntityName = "Workflow";
            oAttributeMapData_Wf.Condition = {};
            oAttributeMapData_Wf.Projection = {
                WorkflowName: true
            };
            oAttributeMapData_Wf.schemaName = schemaPackName;
            oAttributeMapData_Wf.cdsName = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(oAttributeMapData_Wf),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    if (data != "") {
                       
                        workflowIdCombo.addItem(new sap.ui.core.ListItem({
                            text: "Select"
                        }));
                        for (var i = 0; i < data.length; i++) {
                            workflowIdCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].WorkflowName
                            }));
                        }
                    } else {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
           
            workflowIdCombo.attachChange(function() {
                workflowStepIdCombo.removeAllItems();
                var oAttributeMapData_Wfs = {};
                oAttributeMapData_Wfs.EntityName = "WorkflowStep";
                oAttributeMapData_Wfs.Condition = [{
                    ColumnName: "WorkflowNameParam.WorkflowName",
                    Value: workflowIdCombo.getValue()
                }];
                oAttributeMapData_Wfs.Projection = {
                    SourceName: true
                };
                oAttributeMapData_Wfs.schemaName = schemaPackName;
                oAttributeMapData_Wfs.cdsName = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData_Wfs),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != "") {
                            workflowStepIdCombo.removeAllItems();
                            for (var i = 0; i < data.length; i++) {
                                workflowStepIdCombo.addItem(new sap.ui.core.ListItem({
                                    text: data[i].SourceName
                                }));
                            }
                        } else {}
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    }
                });
            });
        }
        var dummy = new sap.ui.commons.Label({
            text	: "Level:",
            labelFor: "levelTF"
        });

        function Diabled() {
            var part = partIdCombo.getValue();
            var WorkFlow = workflowIdCombo.getValue();
            if (part == "Select" && WorkFlow == "Select") {
                alternatePartIdCombo.setEnabled(false);
                workflowStepIdCombo.setEnabled(false);
            } else {
                alternatePartIdCombo.setEnabled(true);
                workflowStepIdCombo.setEnabled(true);
            }
        }
       
        function setLayouts() {
            bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width      : '680px',
                columns    : 5,
                widths     : ['160px', '160px', '160px', '140px', '50px']
            });
            bomItemModificationLayout.createRow(dummy);
            bomItemModificationLayout.createRow(bomItemNameComboLabel, bomItemNameCombo);
            bomItemModificationLayout.createRow(bomIdLabel, bomIdCombo);
            bomItemModificationLayout.createRow(partIdLabel, partIdCombo);
            bomItemModificationLayout.createRow(alternatePartIdLabel, alternatePartIdCombo);
            bomItemModificationLayout.createRow(workflowIdLabel, workflowIdCombo);
            bomItemModificationLayout.createRow(workflowStepIdLabel, workflowStepIdCombo);
            bomItemModificationLayout.createRow(PharmaClassificationLabel, PharmaClassificationIdCombo);
            bomItemModificationLayout.createRow(plannedQtyLabel, plannedQtyTF, UomLabel);
            bomItemModificationLayout.createRow(OverageLabel, overageTF);
            bomItemModificationLayout.createRow(sequenceLabel, sequenceTF);
            bomItemModificationLayout.createRow(levelLabel, levelTF);
            bomItemModificationLayout.createRow(createBomItemButton, deleteBomItemButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bomItemModificationLayout.createRow(serverResponseMLC);
        }
        return bomItemModificationLayout;
    }
});