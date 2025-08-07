

sap.ui.jsview("com.atachi.base.designer.prefix.prefix_modification", {
		getControllerName : function() {
			return "com.atachi.base.designer.prefix.prefix_modification";
		},
			createContent : function(oController) {
					var prefixNameCombo 	= null;
					var prefixNameComboLebel= null;
					var prefixDescLabel 	= null;
					var prefixDescTF 		= null;
					var prefixTagLabel 		= null;
					var prefixTagTF 		= null;
					var createPrefixButton  = null;
					var prefixTagTFFlag		= true;
					var deletePrefixButton  = null;
					var prefixNameFlag 		= true;
					var prefixDescTFFlag    = true;
					
					createPrefixComponents();
					setLayouts();
					
					if(objectKeyGlobal!='Prefix'){
					prefixNameValue	   = objectKeyGlobal;
					
					prefixNameCombo.setValue(prefixNameValue);
					try{
						prefixNameCombo.fireChange();
					}catch(exception){
						console.log("Ignore this Message="+exception.message);
					}
					ENTITY_BASED_KEY={PrefixName:objectKeyGlobal};
					}
					
					function createPrefixComponents() {
						prefixNameCombo = new sap.ui.commons.ComboBox({
								change : function(){
										prefixNameFlag    = false;
										 var currentValue = this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										 if(currentValue=='')
									    	   mbox("ERROR","Prefix Name",ValidationMessages.ATA_0016_EMPTY);
										 else if(currentValue.length>ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH)
									    	   mbox("ERROR","Prefix Name",ValidationMessages.ATA_0107_PRFXNAME_LEVEL_LENGTH_MAX_ERROR);
									     else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									    	   mbox("ERROR","Prefix Name",ValidationMessages.ATA_008_ALPHA_NUMERIC);
									     else if(currentValue.charAt("0") == " ")
									   		   mbox("ERROR","Prefix Name",ValidationMessages.ATA_0016_EMPTY);
									     else{
									    	 this.setValueState(sap.ui.core.ValueState.Success);
									    	 ServerResponse.setText("");
									    	 prefixNameFlag=true;
									     }
										 AttributeSetView = sap.ui.view({
											viewName : "com.atachi.base.designer.home.attribute_set_modification",
											type     : sap.ui.core.mvc.ViewType.JS
										 });
										AttributeSetPanel.removeAllContent();
										AttributeSetPanel.addContent(AttributeSetView);
								  }
						});
						prefixNameCombo.setPlaceholder("Enter Prefix Name");
						prefixNameCombo.setTooltip("This field should be Alphabet");
						prefixNameCombo.setEditable(true);
						
						prefixNameComboTemplate = new sap.ui.core.ListItem({
							text : "{distinctPrefix>PrefixName}"
						});
						
						prefixNameComboLebel = new sap.ui.commons.Label({
							text 	 : "Prefix Name:",
							required : true,
							labelFor : "prefixNameCombo"
						});
						
						
						prefixDescLabel = new sap.ui.commons.Label({
							text 	 : "Prefix Desc:",
							labelFor : "prefixDescTF"
						});
						
						// create prefix Description text field.
						prefixDescTF = new sap.ui.commons.TextField({
								change : function(){
									prefixDescTFFlag=false;
									 var currentValue=this.getValue();
									 this.setValueState(sap.ui.core.ValueState.Error);
									   if(currentValue.length>ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
								    	   mbox("ERROR","Prefix Description",ValidationMessages.ATA_0082_PREFIXDESC_LENGTH_MAX_ERROR);
									   else if(currentValue.charAt("0") == " ")
									   		mbox("ERROR","Prefix Description",ValidationMessages.ATA_0016_EMPTY);
									  else{
										  	this.setValueState(sap.ui.core.ValueState.Success);
										  	prefixDescTFFlag=true;
								      }
								  }
						});
						
						prefixDescTF.setPlaceholder("Enter Prefix Description");
						prefixDescTF.setTooltip("This field must be Alpha Numeric");
						
						prefixTagLabel = new sap.ui.commons.Label({
							text     : "Prefix Tag:",
							labelFor : "prefixTagTF"
						});
						
						// create prefix Description text field.
						prefixTagTF = new sap.ui.commons.TextField({
								change : function(){
									 prefixTagTFFlag   = false;
									 var currentValue = this.getValue();
									 this.setValueState(sap.ui.core.ValueState.Error);
									  if(currentValue.length>ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
								    	   mbox("ERROR","Prefix Tag",ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
									  else if(currentValue.charAt("0") == " ")
									   		mbox("ERROR","Prefix Tag",ValidationMessages.ATA_0016_EMPTY);
									  else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
								    	   mbox("ERROR","Prefix Tag",ValidationMessages.ATA_008_ALPHA_NUMERIC);
									  else{
										  this.setValueState(sap.ui.core.ValueState.Success);
										  prefixTagTFFlag=true;
								       }
								  }
						});
						prefixDescTF.setPlaceholder("Enter Prefix Tag");
						prefixDescTF.setTooltip("This field must be Alpha Numeric");
						
						createPrefixButton = new sap.ui.commons.Button({
							text  : "Add / Modify Prefix",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : createPrefix
						});
				
						// Delete Prefix button
						deletePrefixButton = new sap.ui.commons.Button( {
							text  : "Delete Prefix",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : deletePrefix
						});
				
					    // create prefix name Components.
						prefixNameCombo.attachChange(function() {
								 selectedPrefixName = prefixNameCombo.getValue();
							     console.log("selectedCombo-" + selectedPrefixName);
								 singlePrefixModel = new sap.ui.model.json.JSONModel();
								 var oAttributeMapData = {};
								 oAttributeMapData.EntityName = "Prefix";
								 oAttributeMapData.Condition =  [{ColumnName : "PrefixName",Value : selectedPrefixName}];
									
								 oAttributeMapData.schemaName = schemaPackName;
								 oAttributeMapData.cdsName    = cdsName;
								 
							     $.ajax({
										type        : "POST",
										url         : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data        : JSON.stringify(oAttributeMapData),
										dataType    : "json",
										beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete    : function(data) {sap.ui.core.BusyIndicator.hide();},
										success     : function(data) {
											
											if (data.length > 0) {
												console.log('singleWorkInsModel-'+ data);
												singlePrefixModel.setData({
													prefixValues : data[0]
												});
											}else{
												singlePrefixModel.setData({
													prefixValues : {}
												});
											}
											console.log('singlePrefixModel-'+ singlePrefixModel.getJSON());
											sap.ui.getCore().setModel(singlePrefixModel,"singlePrefixModel");
											prefixDescTF.bindValue("singlePrefixModel>/prefixValues/PrefixDescription");
											prefixTagTF.bindValue("singlePrefixModel>/prefixValues/PrefixTag");
										},error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
										},
								  });
							});
				
						ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
						});
					}
					
				    // this function is user to verify input field 
					function verifyInputField(){
						if(!prefixNameFlag || prefixNameCombo.getValue()==''){
							 prefixNameCombo.setValueState(sap.ui.core.ValueState.Error);
							 mbox("ERROR","Prefix Name",ValidationMessages.ATA_0016_EMPTY);
							 return false;
						}else if(!prefixDescTFFlag){
							prefixDescTF.setValueState(sap.ui.core.ValueState.Error);
							return false;
						}else if(!prefixTagTFFlag){
							prefixTagTF.setValueState(sap.ui.core.ValueState.Error);
							return false;
						}
							return true;
					}
					
					 // this function is use to create prefix
				   function createPrefix() {
							var createJSONData = {};
							var data		   = {};
						    var prefixName     = prefixNameCombo.getValue().trim();
							objectKeyGlobal    = prefixName;
							
							if (verifyInputField()){
									data.PrefixName           = prefixName;
									data.PrefixDescription    = prefixDescTF.getValue();
									data.PrefixTag            = prefixTagTF.getValue();
									createJSONData.EntityName = "Prefix";
						
									createJSONData.SessionUser    = sessionUserId;
									createJSONData.JSONEntityData = data;
									createJSONData.KeyData = {
										PrefixName : prefixName
									};
									data.adminUserId = sessionUserId;
									
									createJSONData.schemaName = schemaPackName;
									createJSONData.cdsName    = cdsName;
								
									$.ajax({
											type		 : "POST",
											url 		 : "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
											contentType  : "application/json",
											data      	 : JSON.stringify(createJSONData),
											dataType 	 : "json",
											beforeSend 	 : function(data) {sap.ui.core.BusyIndicator.show(0);},
											complete	 : function(data) {sap.ui.core.BusyIndicator.hide();},
											success 	 : function(response) {
												console.log("Result==>",response);
												ServerResponse.setText(response);
												refreshPrefix();
											},error : function(response) {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													ServerResponse.setText(JSON.stringify(response.responseText));
												else
													ServerResponse.setText("Invalid Service Name");
											},
									 });
								} else {
									ServerResponse.setText("Please correct the input fields.");
								}
					  }
					
					// this function is use to delete prefix
					function deletePrefix() {
							var deleteJSONData = {};
							var prefixName    = prefixNameCombo.getValue();
							objectKeyGlobal   = prefixName;
							deleteJSONData.EntityName  = "Prefix";
							deleteJSONData.SessionUser = sessionUserId;
							deleteJSONData.KeyData = {
									PrefixName : prefixName
							};
							deleteJSONData.schemaName = schemaPackName;
							deleteJSONData.cdsName    = cdsName;
					
							$.ajax({
									type       : "POST",
									url        : "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
									contentType: "application/json",
									data       : JSON.stringify(deleteJSONData),
									dataType   : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
									success    : function(response) {
										console.log("Result==>", response);
										ServerResponse.setText(JSON.stringify(response));
										prefixDescTF.setValue("");
										prefixTagTF.setValue("");
										refreshPrefix();
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
								});
					 }
					// this function is use to refresh prefix nodes.
					function refreshPrefix(){
							var viewData = {};
							viewData.EntityName = "Prefix";
							viewData.Projection = {
								PrefixName : true
							};
							viewData.OrderBy = [ {ColumnName : "PrefixName",Desc:false}];
							
							viewData.schemaName = schemaPackName;
							viewData.cdsName    = cdsName;
							
							$.ajax({
									type        : "POST",
									url         : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data        : JSON.stringify(viewData),
									dataType    : "json",
									beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete    : function(data) {sap.ui.core.BusyIndicator.hide();},
									success     : function(data) {
										var prefixModel = new sap.ui.model.json.JSONModel();  
										prefixModel.setData({prefixRows : data});
										sap.ui.getCore().setModel(prefixModel,"prefixModel");
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
							});
					  }
					
					// this function is use to set layout of prefix ui.
					function setLayouts() {
						prefixModificationLayout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width       : '680px',
							columns     : 5,
							widths      : [ '200px', '200px', '150px', '110px', '10px' ] 
						});
						prefixModificationLayout.createRow(prefixNameComboLebel, prefixNameCombo);
						prefixModificationLayout.createRow(prefixDescLabel, prefixDescTF);
						prefixModificationLayout.createRow(prefixTagLabel, prefixTagTF);
						prefixModificationLayout.createRow(createPrefixButton,deletePrefixButton);
						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(4);
						serverResponseMLC.addContent(ServerResponse);
						prefixModificationLayout.createRow(serverResponseMLC);
						
					}
					return prefixModificationLayout;
			}
	});
