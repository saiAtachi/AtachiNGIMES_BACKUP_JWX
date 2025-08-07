sap.ui.jsview("com.atachi.base.designer.equipment.equipment_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.equipment.equipment_modification";
    },
    createContent: function(oController) {
        var equipmentNameCombo 			= null;
        var equipmentNameComboLebel 	= null;
        var equipmentIdLabel 			= null;
        var equipmentIdTF 				= null;
        var equipmentCategoryLabel 		= null;
        var equipmentCategoryDropBox 	= null;
        var equipmentDescLabel 			= null;
        var equipmentDescTF 			= null;
        var machineSpeedLabel 			= null;
        var machineSpeedTF 				= null;
        var sizeTF 						= null;
        var createEquipmentButton 		= null;
        var deleteEquipmentButton 		= null;
        var machineSpeedTFFlag 			= true;
        equipmentNameFlag 				= true;
        equipmentDescTFFlag 			= true;
        equipmentIDTFFlag 				= true;
        sizeTFFlag 						= true;
        createEquipmentComponents();
        setLayouts();
        if (objectKeyGlobal != 'Equipment') {
            equipmentNameValue = objectKeyGlobal;
            equipmentNameCombo.setValue(equipmentNameValue);
            try {
                equipmentNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                EquipmentName: objectKeyGlobal
            };
        }
        
        function createEquipmentComponents() {
                equipmentNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        equipmentNameFlag	= false;
                        var currentValue 	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            ServerResponse.setText("");
                            equipmentNameFlag = true;
                        }
                        AttributeSetView = sap.ui.view({
                            viewName: "com.atachi.base.designer.home.attribute_set_modification",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        AttributeSetPanel.removeAllContent();
                        AttributeSetPanel.addContent(AttributeSetView);
                    }
                });
                equipmentNameCombo.setPlaceholder("Enter Equipment Name");
                equipmentNameCombo.setTooltip("This field should be Alphabet");
                equipmentNameCombo.setEditable(true);
                equipmentNameComboTemplate = new sap.ui.core.ListItem({
                    text		: "{distinctEquipment>EquipmentName}"
                });
                equipmentNameComboLebel = new sap.ui.commons.Label({
                    text		: "Equipment Name:",
                    required	: true,
                    labelFor	: "equipmentNameCombo"
                });
                equipmentIdLabel = new sap.ui.commons.Label({
                    text		: "Equipment Id:",
                    required	: true,
                    labelFor	: "equipmentIdTF"
                });
                equipmentIdTF = new sap.ui.commons.TextField({
                    change: function() {
                        equipmentIDTFFlag	= false;
                        var currentValue	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Equipment ID", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Equipment ID", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            equipmentIDTFFlag	= true;
                        }
                    }
                });
                equipmentIdTF.setPlaceholder("Enter Equipment ID");
                equipmentIdTF.setTooltip("This field must be Alpha Numeric");
                equipmentCategoryLabel = new sap.ui.commons.Label({
                    text		: "Select Category:",
                    labelFor	: "equipmentCategoryDropBox"
                });
                equipmentCategoryDropBox = new sap.ui.commons.DropdownBox({
                    maxPopupItems	: 8,
                    change : function(){
                    	var equipmentCategory=equipmentCategoryDropBox.getValue();
                    	if(equipmentCategory!="Select"){
                    		equipmentCategoryDropBox.setValueState(sap.ui.core.ValueState.Success);
                    		return true;
                    	}
                    }
                });
                
                
                
                
                equipmentCategoryDropBox.setPlaceholder("Select Category");
                var euipmentCategoryTemplate = new sap.ui.core.ListItem({
                    text	: "{categoryNameRows>EquipmentCategoryName}"
                });
                machineSpeedLabel = new sap.ui.commons.Label({
                    text		: "Machine Speed:",
                    labelFor	: "machineSpeedTF"
                });
                machineSpeedTF = new sap.ui.commons.TextField({
                    change: function() {
                        machineSpeedTFFlag	= false;
                        var currentValue	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.trim() == "") mbox("ERROR", "Machine Speed", ValidationMessages.ATA_0016_EMPTY);
                        else if (!currentValue.match(ValidationRegex.ATA_211_POINT)) mbox("ERROR", "Machine Speed", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            machineSpeedTFFlag = true;
                        }
                    }
                });
                
                sizeLabel = new sap.ui.commons.Label({
                    text		: "Size:",
                    required	: true,
                    labelFor	: "SizeTF"
                });
                sizeTF 	= new sap.ui.commons.TextField({
                    change: function() {
                        sizeTFFlag 			= false;
                        var currentValue 	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.trim() == "") mbox("ERROR", "Size", "This field should not be Empty!");
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            sizeTFFlag 	= true;
                        }
                    }
                });
                
                var categoryModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData 			= {};
                oAttributeMapData.EntityName 	= "EquipmentCategory";
                oAttributeMapData.Projection 	= {
                    EquipmentCategoryName		: true
                };
                oAttributeMapData.schemaName 	= schemaPackName;
                oAttributeMapData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        if (data.length > 0) {
                            console.log('singleWorkInsModel-' + data);
                            equipmentCategoryDropBox.addItem(new sap.ui.core.ListItem({
                                text	: "Select"
                            }));
                            for (var i = 0; i < data.length; i++) {
                                equipmentCategoryDropBox.addItem(new sap.ui.core.ListItem({
                                    text	: data[i].EquipmentCategoryName
                                }));
                            }
                        } else {
                            categoryModel.setData({
                                equipmentValues: {}
                            });
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                
                equipmentDescLabel = new sap.ui.commons.Label({
                    text		: "Equipment Desc:",
                    labelFor	: "equipmentDescTF"
                });
               
                equipmentDescTF = new sap.ui.commons.TextField({
                    change: function() {
                        equipmentDescTFFlag		= false;
                        var currentValue		= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Equipment Description", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Equipment Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            equipmentDescTFFlag = true;
                        }
                    }
                });
                equipmentDescTF.setPlaceholder("Enter Equipment Description");
                equipmentDescTF.setTooltip("This field must be Alpha Numeric");
                
                createEquipmentButton = new sap.ui.commons.Button({
                    text	: "Add / Modify Equipment",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press   : createEquipment
                   
                });
         
                deleteEquipmentButton = new sap.ui.commons.Button({
                    text	: "Delete Equipment",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: deleteEquipment
                });
                
                equipmentNameCombo.attachChange(function() {
                    selectedEquipmentName			= equipmentNameCombo.getValue();
                    singleEquipmentModel			= new sap.ui.model.json.JSONModel();
                    var oAttributeMapData 			= {};
                    oAttributeMapData.EntityName	= "Equipment";
                    oAttributeMapData.Condition 	= [{
                        ColumnName	: "EquipmentName",
                        Value		: selectedEquipmentName
                    }];
                    oAttributeMapData.schemaName 	= schemaPackName;
                    oAttributeMapData.cdsName 		= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(oAttributeMapData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            if (data.length > 0) {
                                console.log('singleWorkInsModel-' + data);
                                singleEquipmentModel.setData({
                                    equipmentValues	: data[0]
                                });
                                console.log('singleEquipmentModel-' + singleEquipmentModel.getJSON());
                                sap.ui.getCore().setModel(singleEquipmentModel, "singleEquipmentModel");
                                console.log('data', data[0].Category)
                                if (data[0].Category != "undefined" && data[0].Category != null) equipmentCategoryDropBox.bindValue("singleEquipmentModel>/equipmentValues/Category/EquipmentCategoryName");
                                equipmentIdTF.setValue(data[0].EquipmentId);
                                equipmentDescTF.setValue(data[0].EquipmentDescription);
                                machineSpeedTF.setValue(data[0].MachineSpeed);
                                sizeTF.setValue(data[0].Size);
                            } else {
                                equipmentIdTF.setValue("");
                                equipmentDescTF.setValue("");
                                machineSpeedTF.setValue("");
                                sizeTF.setValue("");
                                equipmentCategoryDropBox.setValue("Select");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                });
                ServerResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
            
        function verifyInputField() {
                if (!equipmentNameFlag || equipmentNameCombo.getValue() == '') {
                    equipmentNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!equipmentDescTFFlag) {
                    equipmentDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                } else if (!machineSpeedTFFlag || equipmentIdTF.getValue() == 0) {
                    equipmentIdTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Equipment Id", "This field should not be Empty!");
                    return false;
                }else if(equipmentCategoryDropBox.getValue().trim()=="Select"){
                	equipmentCategoryDropBox.setValueState(sap.ui.core.ValueState.Error);
                	mbox("INFORMATION", "Equipment", "Please Select The Equipment Category");
                    return false;
                }
                
                if (!machineSpeedTFFlag || machineSpeedTF.getValue() == 0) {
                    machineSpeedTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Machine Speed", "This field should not be zero and character!");
                    return false;
                } else if (machineSpeedTF.getValue().length > ValidationLimits.ATA_171_Equipment_Speed_MAX_LENGTH) {
                    machineSpeedTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Equipment Speed", "Machine Speed Length Should be less that 10 Character.");
                    return false;
                } else if (!sizeTFFlag || sizeTF.getValue() == '') {
                    sizeTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Size", "This field should not be Empty!");
                    return false;
                }
                return true;
            }
           
        function createEquipment() {
                var createJSONData		= {};
                var data 				= {};
                var equipmentName 		= equipmentNameCombo.getValue().trim();
                objectKeyGlobal 		= equipmentName;
                var category 			= equipmentCategoryDropBox.getValue();
                if (verifyInputField()) {
                    var oJSONEntityData = {
                        SubEntity	: "EquipmentCategory",
                        Key: {
                            EquipmentCategoryName	: category
                        }
                    };
                    data.Category					= oJSONEntityData;
                    data.EquipmentName				= equipmentName;
                    data.EquipmentId 				= equipmentIdTF.getValue();
                    data.Size 						= sizeTF.getValue();
                    data.EquipmentDescription		= equipmentDescTF.getValue();
                    data.MachineSpeed 				= parseInt(machineSpeedTF.getValue());
                    createJSONData.EntityName 		= "Equipment";
                    createJSONData.SessionUser		= sessionUserId;
                    createJSONData.JSONEntityData	= data;
                    createJSONData.KeyData 			= {
                        EquipmentName	: equipmentName,
                        EquipmentId		: equipmentIdTF.getValue()
                    };
                    data.adminUserId 				= sessionUserId;
                    createJSONData.schemaName 		= schemaPackName;
                    createJSONData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshEquipment();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
           
        function deleteEquipment() {
                var deleteJSONData			= {};
                var equipmentName 			= equipmentNameCombo.getValue();
                objectKeyGlobal 			= equipmentName;
                deleteJSONData.EntityName 	= "Equipment";
                deleteJSONData.SessionUser 	= sessionUserId;
                deleteJSONData.KeyData 		= {
                    EquipmentName	: equipmentName,
                    EquipmentId		: equipmentIdTF.getValue()
                };
                deleteJSONData.schemaName 		= schemaPackName;
                deleteJSONData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(deleteJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        equipmentDescTF.setValue("");
                        refreshEquipment();
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function refreshEquipment() {
                var viewData 			= {};
                viewData.EntityName 	= "Equipment";
                viewData.Projection 	= {
                    EquipmentName	: true
                };
                viewData.OrderBy 		= [{
                    ColumnName	: "EquipmentName",
                    Desc		: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        var equipmentModel	= new sap.ui.model.json.JSONModel();
                        equipmentModel.setData({
                            equipmentRows	: data
                        });
                        sap.ui.getCore().setModel(equipmentModel, "equipmentModel");
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function setLayouts() {
            equipmentModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            
            equipmentModificationLayout.createRow(equipmentNameComboLebel, equipmentNameCombo);
            equipmentModificationLayout.createRow(equipmentIdLabel, equipmentIdTF);
            equipmentModificationLayout.createRow(equipmentCategoryLabel, equipmentCategoryDropBox);
            equipmentModificationLayout.createRow(equipmentDescLabel, equipmentDescTF);
            equipmentModificationLayout.createRow(machineSpeedLabel, machineSpeedTF);
            equipmentModificationLayout.createRow(sizeLabel, sizeTF);
            equipmentModificationLayout.createRow(createEquipmentButton, deleteEquipmentButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            equipmentModificationLayout.createRow(serverResponseMLC);
        }
        return equipmentModificationLayout;
    }
});