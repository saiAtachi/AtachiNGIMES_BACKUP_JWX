sap.ui.jsview("com.atachi.base.designer.reasonCodes.reasonCodes_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.reasonCodes.reasonCodes_modification";
    		},
       createContent: function(oController) {
		        var reasonCodesNameCombo 		= null;
		        var reasonCodesNameComboLebel 	= null;
		        var reasonCodesDescLabel 		= null;
		        var reasonCodesDescTF 			= null;
		        var categoryLabel 				= null;
		        var categoryDropBox 			= null;
		        var operationLabel 				= null;
		        var operationDropBox 			= null;
		        var saveReasonCodesButton 		= null;
		        var deleteReasonCodesButton 	= null;
		        reasonCodesNameFlag 			= true;
		        reasonCodesDescTFFlag 			= true;
		        createReasonCodesComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'ReasonCodes') {
		            reasonCodesNameValue = objectKeyGlobal;
		            reasonCodesNameCombo.setValue(reasonCodesNameValue);
		            try {
		                reasonCodesNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                ReasonCodesName: objectKeyGlobal
		            };
		        }
		        
		        function createReasonCodesComponents() {
		            reasonCodesNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    reasonCodesNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') mbox("ERROR", "ReasonCodes Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "ReasonCodes Name", ValidationMessages.ATA_0109_RESNCDSNAME_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "ReasonCodes Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "ReasonCodes Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        reasonCodesNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            reasonCodesNameCombo.setPlaceholder("Enter ReasonCodes Name");
		            reasonCodesNameCombo.setTooltip("This field should be Alphabet");
		            reasonCodesNameCombo.setEditable(true);
		            
		            reasonCodesNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctReasonCodes>ReasonCodesName}"
		            });
		            
		            reasonCodesNameComboLebel = new sap.ui.commons.Label({
		                text: "ReasonCodes Name:",
		                required: true,
		                labelFor: "reasonCodesNameCombo"
		            });
		            
		            reasonCodesDescLabel = new sap.ui.commons.Label({
		                text: "ReasonCodes Desc:",
		                labelFor: "reasonCodesDescTF"
		            });
		            
		            reasonCodesDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    reasonCodesDescTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "ReasonCodes Description", ValidationMessages.ATA_0084_REASONCODESDESC_LENGTH_MAX_ERROR);
		                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "ReasonCodes Description", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        reasonCodesDescTFFlag = true;
		                    }
		                }
		            });
		            reasonCodesDescTF.setPlaceholder("Enter ReasonCodes Description");
		            reasonCodesDescTF.setTooltip("This field must be Alpha Numeric");
		            
		            categoryLabel = new sap.ui.commons.Label({
		                text: "Category:",
		                labelFor: "categoryDropBox"
		            });
		            
		            categoryDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function (){
		                	if(categoryDropBox.getValue()!="Select"){
		                		categoryDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;
		                	}
		                }
		            });
		            
		            categoryDropBox.setPlaceholder("Select Category");
		            
		            categoryDropBox.addItem(new sap.ui.core.ListItem({
		                text: "Select"
		            }));
		            
		            for (var index = 0; index < reasonCodes_Category.length; index++) categoryDropBox.addItem(new sap.ui.core.ListItem({
		                text: reasonCodes_Category[index]
		            }));
		            
		            operationLabel = new sap.ui.commons.Label({
		                text: "Operation:",
		                labelFor: "operationsDropbox"
		            });
		            
		            operationDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function (){
		                	if(operationDropBox.getValue()!="Select"){
		                		operationDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;	
		                	}
		                }
		            });
		            
		            operationDropBox.setPlaceholder("Select Operation");
		            
		            var operationTemplate = new sap.ui.core.ListItem({
		                text: "{operationNameList>OperationName}"
		            });
		            
		            var operationComboModel = new sap.ui.model.json.JSONModel();
		            var oAttributeMapData = {};
		            oAttributeMapData.EntityName = "Operation";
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
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(data) {
			                    operationComboModel.setData({
			                        operationNameList: data
			                    });
			                    console.log('cols-' + operationComboModel.getJSON());
			                    sap.ui.getCore().setModel(operationComboModel, "operationNameList");
			                    operationDropBox.bindItems("operationNameList>/operationNameList", operationTemplate);
			                    operationDropBox.addItem(new sap.ui.core.ListItem({
			                        text: "Select"
			                    }));
			                    console.log('values binded');
			                },error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		   
		            saveReasonCodesButton = new sap.ui.commons.Button({
		                text: "Add / Modify ReasonCodes",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press : saveReasonCodes
		            });
		            
		            deleteReasonCodesButton = new sap.ui.commons.Button({
		                text: "Remove ReasonCodes",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: deleteReasonCodes
		            });
		            
		            reasonCodesNameCombo.attachChange(function() {
		                selectedReasonCodesName = reasonCodesNameCombo.getValue();
		                console.log("selectedCombo-" + selectedReasonCodesName);
		                singleReasonCodesModel = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData 			= {};
		                oAttributeMapData.EntityName	= "ReasonCodes";
		                oAttributeMapData.Condition 	= [{
		                    ColumnName: "ReasonCodesName",
		                    Value: selectedReasonCodesName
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
			                            singleReasonCodesModel.setData({
			                                reasonCodesValues: data[0]
			                            });
			                            console.log('singleReasonCodesModel-' + singleReasonCodesModel.getJSON());
			                            sap.ui.getCore().setModel(singleReasonCodesModel, "singleReasonCodesModel");
			                            reasonCodesDescTF.bindValue("singleReasonCodesModel>/reasonCodesValues/ReasonCodesDescription");
			                            reasonCodesDescTF.bindValue("singleReasonCodesModel>/reasonCodesValues/ReasonCodesDescription");
			                            categoryDropBox.bindValue("singleReasonCodesModel>/reasonCodesValues/Category");
			                            operationDropBox.bindValue("singleReasonCodesModel>/reasonCodesValues/Operations/OperationName");
			                        } else {
			                            reasonCodesDescTF.setValue("");
			                            categoryDropBox.setValue("Select");
			                            operationDropBox.setValue("Select");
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
		            if (!reasonCodesNameFlag || reasonCodesNameCombo.getValue() == '') {
		                reasonCodesNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "ReasonCodes Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            }else if(categoryDropBox.getValue()=="Select"){
		            	categoryDropBox.setValueState(sap.ui.core.ValueState.Error);
		            	mbox("ERROR", "Category ", "Please Select The Category");
                        return false;

		            } else if(operationDropBox.getValue()=="Select"){
		            	operationDropBox.setValueState(sap.ui.core.ValueState.Error);
		            	mbox("ERROR", "Operation", "Please Select The Operation");
	                    return false;
		            }else if (!reasonCodesDescTFFlag) {
		                reasonCodesDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function saveReasonCodes() {
			            var createJSONData 	= {};
			            var data 			= {};
			            var reasonCodesName = reasonCodesNameCombo.getValue().trim();
			            objectKeyGlobal 	= reasonCodesName;
			            var operations 	= operationDropBox.getValue();
			            if (verifyInputField()) {
			                var oJSONEntityData = {
			                    SubEntity: "Operation",
			                    Key: {
			                        OperationName: operations
			                    }
			                };
			                data.Operations 				= oJSONEntityData;
			                data.ReasonCodesName 			= reasonCodesName;
			                data.ReasonCodesDescription 	= reasonCodesDescTF.getValue();
			                data.Category 					= categoryDropBox.getValue();
			                createJSONData.EntityName 		= "ReasonCodes";
			                createJSONData.SessionUser 		= sessionUserId;
			                createJSONData.JSONEntityData 	= data;
			                createJSONData.KeyData = {
			                    ReasonCodesName: reasonCodesName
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
				                        refreshReasonCodes();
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
		        }
		        
		        function deleteReasonCodes() {
		            var deleteJSONData 			= {};
		            var reasonCodesName 		= reasonCodesNameCombo.getValue();
		            objectKeyGlobal 			= reasonCodesName;
		            deleteJSONData.EntityName 	= "ReasonCodes";
		            deleteJSONData.SessionUser 	= sessionUserId;
		            deleteJSONData.KeyData 	= {
		                ReasonCodesName: reasonCodesName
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
			                    refreshReasonCodes();
			                    reasonCodesDescTF.setValue("");
			                    categoryDropBox.setValue("");
			                    operationDropBox.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        
		        //this function is use to refresh ReasonCodes.
		        function refreshReasonCodes() {
		            var viewData 		= {};
		            viewData.EntityName = "ReasonCodes";
		            viewData.Projection = {
		                ReasonCodesName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "ReasonCodesName",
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
			                    var reasonCodesModel = new sap.ui.model.json.JSONModel();
			                    reasonCodesModel.setData({
			                        reasonCodesRows: response
			                    });
			                    sap.ui.getCore().setModel(reasonCodesModel, "reasonCodesModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function setLayouts() {
		            reasonCodesModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['200px', '200px', '150px', '110px', '10px']
		            });
		            
		            reasonCodesModificationLayout.createRow(reasonCodesNameComboLebel, reasonCodesNameCombo);
		            reasonCodesModificationLayout.createRow(reasonCodesDescLabel, reasonCodesDescTF);
		            reasonCodesModificationLayout.createRow(categoryLabel, categoryDropBox);
		            reasonCodesModificationLayout.createRow(operationLabel, operationDropBox);
		            reasonCodesModificationLayout.createRow(saveReasonCodesButton, deleteReasonCodesButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            reasonCodesModificationLayout.createRow(serverResponseMLC);
		        }
		        return reasonCodesModificationLayout;
    }
});