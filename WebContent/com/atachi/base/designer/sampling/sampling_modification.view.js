sap.ui.jsview("com.atachi.base.designer.sampling.sampling_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.sampling.sampling_modification";
    		},
    createContent: function(oController) {
		        var samplingplanNameCombo 		= null;
		        var samplingplanNameLabel 		= null;
		        var equipmentNameCombo 			= null;
		        var equipmentNameLabel 			= null;
		        var samplingMethodLabel 		= null;
		        var samplingMethodCombo 		= null;
		        var recommendedSamplingSizeCombo = null;
		        var recommendedSamplingSizeLabel = null;
		        var numberOfSamplingText 		= null;
		        var numberOfSamplingLabel 		= null;
		        var samplingStageLabel 			= null;
		        var samplingStageCombo 			= null;
		        var samplingDCSLabel 			= null;
		        var samplingDCSCombo 			= null;
		        var saveSamplingPlanButton 		= null;
		        var deleteSamplingPlanButton 	= null;
		        
		        var samplingplanNameFlag = true;
		        var samplingplanSizeFlag = true;
		        var NumberofsamplingFlag = true;
		        
		        createSamplingPlanComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'SamplingPlan') {
		            samplingplanNameValue = objectKeyGlobal;
		            samplingplanNameCombo.setValue(samplingplanNameValue);
		            try {
		                samplingplanNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                SamplingPlanName: objectKeyGlobal
		            };
		        }
		        
		        function createSamplingPlanComponents() {
		            samplingplanNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    samplingplanNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "SamplingPlan Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_165_SAMPLINGPLAN_NAME_MAX_LENGTH) 
		                    	mbox("ERROR", "SamplingPlan Name", ValidationMessages.ATA_0072_SAMPLING_NAME_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
		                    	mbox("ERROR", "SamplingPlan Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "SamplingPlan Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        samplingplanNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            samplingplanNameCombo.setPlaceholder("Enter SamplingPlan Name");
		            samplingplanNameCombo.setTooltip("This field should be Alphabet");
		            samplingplanNameCombo.setEditable(true);
		            samplingplanNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctSamplingPlan>SamplingPlanName}"
		            });
		            
		            samplingplanNameLabel = new sap.ui.commons.Label({
		                text	: "SamplingPlan Name:",
		                required: true,
		                labelFor: "samplingplanNameCombo"
		            });
		            
		            equipmentNameLabel = new sap.ui.commons.Label({
		                text	: "Equipment Name:",
		                required: true,
		                labelFor: "equipmentNameCombo"
		            });
		            
		            equipmentNameCombo = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function(){
		                	if(equipmentNameCombo.getValue()!="Select"){
		                		equipmentNameCombo.setValueState(sap.ui.core.ValueState.Success);
		                		return true;
		                	}
		                }
		            });
		            
		            equipmentNameCombo.setPlaceholder("Select EquipmentName");
		            var equipmentTemplate = new sap.ui.core.ListItem({
		                text: "{equipmentNameList>EquipmentName}"
		            });
		            
		            var equipmentComboModel = new sap.ui.model.json.JSONModel();
		            var oAttributeMapData = {};
		            oAttributeMapData.EntityName = "Equipment";
		            oAttributeMapData.Condition = [];
		            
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
			                    obj.EquipmentName = "Select";
			                    data.splice(0, 0, obj);
			                    console.log("data issssss" + data.join());
			                    equipmentComboModel.setData({
			                        equipmentNameList: data
			                    });
			                    console.log('cols-' + equipmentComboModel.getJSON());
			                    sap.ui.getCore().setModel(equipmentComboModel, "equipmentNameList");
			                    equipmentNameCombo.bindItems("equipmentNameList>/equipmentNameList", equipmentTemplate);
			                    console.log('values binded');
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		            
		            samplingMethodLabel = new sap.ui.commons.Label({
		                text	: "Sampling Method:",
		                required: true,
		                labelFor: "samplingMethodCombo"
		            });
		            
		            samplingMethodCombo = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 3,
		                change : function (){
		                	if(samplingMethodCombo.getValue()!="Select"){
		                		samplingMethodCombo.setValueState(sap.ui.core.ValueState.Success);
		                		return true;
		                	}
		                }
		            });
		            samplingMethodCombo.setPlaceholder("Select Method");
		            samplingMethodCombo.addItem(new sap.ui.core.ListItem({
		                text: "Select"
		            }));
		            
		            for (var index = 0; index < samplingPlan_Category.length; index++) 
		            	samplingMethodCombo.addItem(new sap.ui.core.ListItem({
		                text: samplingPlan_Category[index]
		            }));
		            
		            samplingStageLabel = new sap.ui.commons.Label({
		                text	: "Sampling Stage:",
		                required: true,
		                labelFor: "samplingStageCombo"
		            });
		            
		            samplingStageCombo = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 3,
		                change : function (){
		                	if(samplingStageCombo.getValue()!="Select"){
		                		samplingStageCombo.setValueState(sap.ui.core.ValueState.Success);
		                		return true;
		                	}
		                }
		            });
		            
		            samplingStageCombo.setPlaceholder("Select Stage");
		            samplingStageCombo.addItem(new sap.ui.core.ListItem({
		                text: "Select"
		            }));
		            
		            for (var index = 0; index < samplingStage_Category.length; index++) 
		            	samplingStageCombo.addItem(new sap.ui.core.ListItem({
		                text: samplingStage_Category[index]
		            }));
		            
		            recommendedSamplingSizeLabel = new sap.ui.commons.Label({
		                text	: "Recommended SamplingSize:",
		                required: true,
		                labelFor: "recommendedSamplingSizeCombo"
		            });
		            
		            recommendedSamplingSizeCombo = new sap.ui.commons.TextField({
		                change: function() {
		                    samplingplanSizeFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.trim() == "") 
		                    	mbox("ERROR", "Recommended SamplingSize", ValidationMessages.ATA_0016_EMPTY);
		                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) 
		                    	mbox("ERROR", "Recommended SamplingSize", ValidationMessages.ATA_009_NUMERIC);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        samplingplanSizeFlag = true;
		                    }
		                }
		            });
		            recommendedSamplingSizeCombo.setPlaceholder("Enter Recommended SamplingSize");
		            recommendedSamplingSizeCombo.setTooltip("This field must be Numeric");
		            numberOfSamplingLabel = new sap.ui.commons.Label({
		                text: "# Number Of Sampling:",
		                required: true,
		                labelFor: "numberOfSamplingText"
		            });
		            
		            numberOfSamplingText = new sap.ui.commons.TextField({
		                change: function() {
		                    NumberofsamplingFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.trim() == "") 
		                    	mbox("ERROR", "Number Of Sampling", ValidationMessages.ATA_0016_EMPTY);
		                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) 
		                    	mbox("ERROR", "Number Of Sampling", ValidationMessages.ATA_009_NUMERIC);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        NumberofsamplingFlag = true;
		                    }
		                }
		            });
		            numberOfSamplingText.setPlaceholder("Enter Recommended SamplingSize");
		            numberOfSamplingText.setTooltip("This field must be Numeric");
		
		            samplingDCSLabel = new sap.ui.commons.Label({
		                text	: "Sampling DCS:",
		                required: true,
		                labelFor: "samplingDCSCombo"
		            });
		            
		            samplingDCSCombo = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function () {
		                	if(samplingDCSCombo.getValue()!="Select"){
		                		samplingDCSCombo.setValueState(sap.ui.core.ValueState.Success);	
		                		return true;
		                	}
		                }
		            });
		            
		            samplingDCSCombo.setPlaceholder("Sampling DCS");
		            var samplingDcsTemplate = new sap.ui.core.ListItem({
		                text: "{samplingDCSNameList>DcsName}"
		            });
		            
		            var samplingDCSComboModel = new sap.ui.model.json.JSONModel();
		            
		            var oAttributeMapData = {};
		            oAttributeMapData.EntityName = "DataCollectionSet";
		            oAttributeMapData.Condition = [];
		            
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
			                    obj.DcsName = "Select";
			                    data.splice(0, 0, obj);
			                    console.log("data issssss" + data.join());
			                    samplingDCSComboModel.setData({
			                        samplingDCSNameList: data
			                    });
			                    console.log('cols-' + samplingDCSComboModel.getJSON());
			                    sap.ui.getCore().setModel(samplingDCSComboModel, "samplingDCSNameList");
			                    samplingDCSCombo.bindItems("samplingDCSNameList>/samplingDCSNameList", samplingDcsTemplate);
			                   
			                    console.log('values binded');
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		            
		            saveSamplingPlanButton = new sap.ui.commons.Button({
		                text	: "Add / Modify SamplingPlan",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press   : saveSamplingPlan
		            });
		            
		            deleteSamplingPlanButton = new sap.ui.commons.Button({
		                text	: "Remove SamplingPlan",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press	: deleteSamplingPlan
		            });
		            
		            samplingplanNameCombo.attachChange(function() {
		                selectedSamplingPlanName = samplingplanNameCombo.getValue();
		                console.log("selectedCombo-" + selectedSamplingPlanName);
		                singleSamplingPlanModel = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "SamplingPlan";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "SamplingPlanName",
		                    Value: selectedSamplingPlanName
		                }];
		                
		                oAttributeMapData.schemaName = schemaPackName;
		                oAttributeMapData.cdsName    = cdsName;

		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(data) {
			                        if (data != "") {
			                            singleSamplingPlanModel.setData({
			                                samplingplanValues: data[0]
			                            });
			                            console.log('singleSamplingPlanModel-' + singleSamplingPlanModel.getJSON());
			                            sap.ui.getCore().setModel(singleSamplingPlanModel, "singleSamplingPlanModel");
			                            equipmentNameCombo.bindValue("singleSamplingPlanModel>/samplingplanValues/EquipmentName/EquipmentName");
			                            samplingMethodCombo.bindValue("singleSamplingPlanModel>/samplingplanValues/SamplingMethod");
			                            recommendedSamplingSizeCombo.bindValue("singleSamplingPlanModel>/samplingplanValues/RecommendedSamplingSize");
			                            samplingStageCombo.bindValue("singleSamplingPlanModel>/samplingplanValues/SamplingStage");
			                            numberOfSamplingText.bindValue("singleSamplingPlanModel>/samplingplanValues/NumberOfSampling");
			                            samplingDCSCombo.bindValue("singleSamplingPlanModel>/samplingplanValues/SamplingDCS/DcsName");
			                        } else {
			                            equipmentNameCombo.setValue("Select");
			                            samplingMethodCombo.setValue("Select");
			                            recommendedSamplingSizeCombo.setValue("");
			                            samplingStageCombo.setValue("Select");
			                            numberOfSamplingText.setValue("");
			                            samplingDCSCombo.setValue("Select");
			                        }
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            });
		            ServerResponse = new sap.ui.commons.TextView({
		                design: sap.ui.commons.TextViewDesign.H5
		            });
		        }
		        
		        function verifyInputField() {
		            if (!samplingplanNameFlag || samplingplanNameCombo.getValue() == '') {
		                samplingplanNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "SamplingPlan Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            }
		            
		            if(equipmentNameCombo.getValue()=="Select"){
		            	equipmentNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Equipment Name", "Please Select The Equipment Name");
                        return false;
		            }else if(samplingMethodCombo.getValue()=="Select"){
		            	samplingMethodCombo.setValueState(sap.ui.core.ValueState.Error);
		            	 mbox("ERROR", "Sampling Method", "Please Select The Sampling Method");
	                        return false
		            }
		            
		            if (!samplingplanSizeFlag || recommendedSamplingSizeCombo.getValue() == 0) {
		                recommendedSamplingSizeCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Recommended SamplingSize", "This field should not be zero and character!");
		                return false;
		            }
		            if (!NumberofsamplingFlag || numberOfSamplingText.getValue() == 0) {
		                numberOfSamplingText.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Number of Sampling", "This field should not be zero and character!");
		                return false;
		            }
		            if (recommendedSamplingSizeCombo.getValue().length > ValidationLimits.ATA_163_RECOMMENTED_SAMPLING_SIZE_LENGTH) {
		                mbox("ERROR", "Recommended SamplingSize", ValidationMessages.ATA_0088_RECOMMENTED_SAMPLING_SIZE_ERROR);
		                return false;
		            }
		            if (numberOfSamplingText.getValue().length > ValidationLimits.ATA_164_NUMBER_OF_SAMPLING_LENGTH) {
		                mbox("ERROR", "Number Of Sampling", ValidationMessages.ATA_0088_NUMBER_OF_SAMPLING_ERROR);
		                return false;
		            }
		            
		            if(samplingStageCombo.getValue()=="Select"){
		            	samplingStageCombo.setValueState(sap.ui.core.ValueState.Error);
		            	 mbox("ERROR", " Sampling Stage ", "Please Select The Sampling Stage");
	                     return false;
		            }else if(samplingDCSCombo.getValue()=="Select"){
		            	samplingDCSCombo.setValueState(sap.ui.core.ValueState.Error);
		            	 mbox("ERROR", "Sampling DCS ", "Please Select The Sampling DCS");
	                        return false;
		            }
		            return true;
		        }
		        
		        function saveSamplingPlan() {
		            var createJSONData 		= {};
		            var data 				= {};
		            var samplingplanName 	= samplingplanNameCombo.getValue().trim();
		            objectKeyGlobal 		= samplingplanName;
		            var EquipmentName 		= equipmentNameCombo.getValue();
		            var SamplingDCS 		= samplingDCSCombo.getValue();
		            if (verifyInputField()) {
		                var oJSONEntityData = {
		                    SubEntity: "Equipment",
		                    Key: {
		                        EquipmentName: EquipmentName
		                    }
		                };
		                var oJSONEntityData1 = {
		                    SubEntity: "DataCollectionSet",
		                    Key: {
		                        DcsName: SamplingDCS
		                    }
		                };
		                data.EquipmentName 			= oJSONEntityData;
		                data.SamplingDCS 			= oJSONEntityData1;
		                data.SamplingPlanName 		= samplingplanName;
		                data.SamplingMethod 		= samplingMethodCombo.getValue();
		                data.RecommendedSamplingSize= parseInt(recommendedSamplingSizeCombo.getValue());
		                data.SamplingStage 			= samplingStageCombo.getValue();
		                data.NumberOfSampling 		= parseInt(numberOfSamplingText.getValue());
		                createJSONData.EntityName 	= "SamplingPlan";
		                createJSONData.SessionUser 	= sessionUserId;
		                createJSONData.JSONEntityData= data;
		                createJSONData.KeyData = {
		                    SamplingPlanName: samplingplanName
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
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        ServerResponse.setText(JSON.stringify(response));
			                        refreshSamplingPlan();
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            } else {
		                ServerResponse.setText("Please correct the input fields.");
		            }
		        }
		        
		        function deleteSamplingPlan() {
		            var deleteJSONData 			= {};
		            var samplingplanName 		= samplingplanNameCombo.getValue();
		            objectKeyGlobal 			= samplingplanName;
		            deleteJSONData.EntityName 	= "SamplingPlan";
		            deleteJSONData.SessionUser 	= sessionUserId;
		            deleteJSONData.KeyData = {
		                SamplingPlanName: samplingplanName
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
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(JSON.stringify(response));
			                    refreshSamplingPlan();
			                    equipmentNameCombo.setValue("");
			                    samplingMethodCombo.setValue("");
			                    recommendedSamplingSizeCombo.setValue("");
			                    samplingStageCombo.setValue("");
			                    numberOfSamplingText.setValue("");
			                    samplingDCSCombo.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        //this function is use to refresh SamplingPlan.
		        function refreshSamplingPlan() {
		            var viewData 		= {};
		            viewData.EntityName = "SamplingPlan";
		            viewData.Projection = {
		                SamplingPlanName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "SamplingPlanName",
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
			                    var samplingplanModel = new sap.ui.model.json.JSONModel();
			                    samplingplanModel.setData({
			                        samplingRows: response
			                    });
			                    sap.ui.getCore().setModel(samplingplanModel, "samplingplanModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function setLayouts() {
		            samplingplanModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['200px', '200px', '150px', '110px', '10px']
		            });
		            samplingplanModificationLayout.createRow(samplingplanNameLabel, samplingplanNameCombo);
		            samplingplanModificationLayout.createRow(equipmentNameLabel, equipmentNameCombo);
		            samplingplanModificationLayout.createRow(samplingMethodLabel, samplingMethodCombo);
		            samplingplanModificationLayout.createRow(recommendedSamplingSizeLabel, recommendedSamplingSizeCombo);
		            samplingplanModificationLayout.createRow(numberOfSamplingLabel, numberOfSamplingText);
		            samplingplanModificationLayout.createRow(samplingStageLabel, samplingStageCombo);
		            samplingplanModificationLayout.createRow(samplingDCSLabel, samplingDCSCombo);
		            samplingplanModificationLayout.createRow(saveSamplingPlanButton, deleteSamplingPlanButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            samplingplanModificationLayout.createRow(serverResponseMLC);
		        }
		        return samplingplanModificationLayout;
    }
});