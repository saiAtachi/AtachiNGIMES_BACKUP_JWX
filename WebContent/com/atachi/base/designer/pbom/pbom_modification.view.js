  sap.ui.jsview("com.atachi.base.designer.pbom.pbom_modification", {
		getControllerName : function() {
					return "com.atachi.base.designer.pbom.pbom_modification";
		},createContent : function(oController) {
			
					var pbomNameCombo 		= null;
					var pbomNameComboLebel 	= null;
					var pbomRevisionLabel 	= null;
					var pbomRevisionCombo 	= null;
					var pbomSourceLabel 	= null;
					var pbomSourceTF 		= null;
					var batchQuantityLabel  = null;
					var batchQuantityTF 	= null;
					var BatchSizeLabel 		= null;
					var BatchSizeTF 		= null;
					var batchUomLabel	    = null;
					var pbomUomCombo   		= null;
					var BatchSizeUomLabel 	= null;
					var BatchSizeUomCombo 	= null;
					var createPbomButton 	= null;
					var deletePbomButton 	= null;	
					
					pbomNameFlag 			= true;
					pbomRevisionFlag 		= true;
					pbomSourceFlag 			= true;
					batchQuantityFlag 		= true;
					transactionIdFlag 		= true;
					BatchSizeFlag 			= true;
					batchUomFlag 			= true;
					BatchSizeUomCombo 		= true;
					createPbomComponents();
					setLayouts();
					
					uomTemplate = new sap.ui.core.ListItem({text : "{UomValuesModel>UOMName}"});
					var oAttributeMapData = {};
					pbomuomModel = new sap.ui.model.json.JSONModel();
					oAttributeMapData.EntityName = "UOM";
					oAttributeMapData.Projection = {
						UOMName : true,
					};
					
					oAttributeMapData.schemaName = schemaPackName;
					oAttributeMapData.cdsName    = cdsName;

					$.ajax({
							type 		: "POST",
							url 		: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
							contentType : "application/json",
							data 		: JSON.stringify(oAttributeMapData),
							dataType 	: "json",
							beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
							complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
							success 	: function(data) {
								   
								var obj={};
								obj.UOMName= "Select";
								data.splice(0, 0, obj);
								console.log("data issssss"+data.join());
								
								 pbomuomModel.setData({UomValuesModel: data});
							 	 sap.ui.getCore().setModel(pbomuomModel,"UomValuesModel");
							 	 pbomUomCombo.bindItems("UomValuesModel>/UomValuesModel",uomTemplate);
							 	 BatchSizeUomCombo.bindItems("UomValuesModel>/UomValuesModel",uomTemplate);
							},error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									ServerResponse.setText(JSON.stringify(response.responseText));
								else
									ServerResponse.setText("Invalid Service Name");
							},
					  });
					
					 if(objectKeyGlobal!="Pbom"){
							var keyArray		 = objectKeyGlobal.split("__");
							pbomNameValue		 = keyArray[0];
							pbomRevisionvalue    = keyArray[1];
							pbomNameCombo.setValue(pbomNameValue);
							pbomRevisionCombo.setValue(pbomRevisionvalue);
							try{
								pbomNameCombo.fireChange();
							}catch(exception){
								console.log("Ignore this Message="+exception.message);
							}
							ENTITY_BASED_KEY={
									PbomName:pbomNameValue,
									PbomRevision:parseInt(pbomRevisionvalue)
							};
							try{
								pbomRevisionCombo.fireChange();
							}catch(exception){
								console.log("Ignore this Message="+exception.message);
							}
				     }
					
					// this function is use to create Pbom components.
					function createPbomComponents() {
							pbomNameCombo = new sap.ui.commons.ComboBox({
								change : function(){
									pbomNameFlag=false;
									var currentValue=this.getValue();
									this.setValueState(sap.ui.core.ValueState.Error);
								    if(currentValue=='')
								     mbox("ERROR","Pbom Name",ValidationMessages.ATA_0016_EMPTY);
								     else if(currentValue.length>ValidationLimits.ATA_177_PPBOM_PPBOMNAME_MAX_LENGTH)
								     mbox("ERROR","Pbom Name",ValidationMessages.ATA_0119_PPBOMNAME_LENGTH_MAX_ERROR);
								     else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
								     mbox("ERROR","Pbom Name",ValidationMessages.ATA_0120_PPBOM_ALPHA_OR_NUMERIC);
								   	 else if(currentValue.charAt("0") == " ")
									 mbox("ERROR","Pbom Name",ValidationMessages.ATA_0016_EMPTY);
								      else{
									       this.setValueState(sap.ui.core.ValueState.Success);
									       ServerResponse.setText("");
									       pbomNameFlag=true;
								       }
								  }
							  });
							pbomNameCombo.setTooltip("This field should  be either Alphabet or Numeric");
							pbomNameCombo.setPlaceholder("Enter Pbom Name");
							pbomNameCombo.setEditable(true);
							pbomNameComboLebel = new sap.ui.commons.Label({
								text     : "Select or Enter Pbom Name:",
								required : true,
								labelFor : "pbomNameCombo"
							});
					
					
						   pbomRevisionLabel = new sap.ui.commons.Label({
								text : "Pbom Revision:",
								required : true,
								labelFor : "pbomRevisionCombo"
						  });
						// this is use to create text field for Pbom Revision
						   pbomRevisionCombo = new sap.ui.commons.ComboBox({   
									change : function(){
										 pbomRevisionFlag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										 console.log('123',currentValue);
										 console.log('currentValue.length ',currentValue.length);
										 console.log('ValidationLimits.ATA_172_PPBOM_PPBOMREVISION_MAX_LENGTH',ValidationLimits.ATA_172_PPBOM_PPBOMREVISION_MAX_LENGTH);
									     if(currentValue=='')
									    	 mbox("ERROR","Pbom Revision",ValidationMessages.ATA_0016_EMPTY);
									     else if(currentValue.length > ValidationLimits.ATA_172_PPBOM_PPBOMREVISION_MAX_LENGTH)
									    	 mbox("ERROR","Pbom Revision",ValidationMessages.ATA_0096_PBOMREVISION_LENGTH_MAX_ERROR);
									     else if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
									    	 mbox("ERROR","Pbom Revision",ValidationMessages.ATA_009_NUMERIC);
									     else if(currentValue.charAt("0") == " ")
											  mbox("ERROR","Pbom Revision",ValidationMessages.ATA_0016_EMPTY);
									     else{
										       this.setValueState(sap.ui.core.ValueState.Success);
										       pbomRevisionFlag=true;
									      }
									  }
								});
						   pbomRevisionCombo.setPlaceholder("Enter Pbom Revision");
						   pbomRevisionCombo.setEditable(true);
						   pbomRevisionCombo.setTooltip("This field must be Numeric");
						
						   pbomSourceLabel = new sap.ui.commons.Label({
							   text : "Pbom Source:",
							   labelFor : "pbomSourceTF"
						   });
						// this is use to create field for Pbom Source.
						   pbomSourceTF = new sap.ui.commons.TextField({
									change : function(){
										 pbomSourceFlag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
									      if(currentValue.length>ValidationLimits.ATA_109_PPBOM_PPBOMSOURCE_MAX_LENGTH)
									    	   mbox("ERROR","Pbom Source",ValidationMessages.ATA_0019_PPBOMSOURCE_LENGTH_MAX_ERROR);
									      else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									    	   mbox("ERROR","Pbom Source",ValidationMessages.ATA_008_ALPHA_NUMERIC);
									      else if(currentValue.charAt("0") == " ")
												 mbox("ERROR","Pbom Source",ValidationMessages.ATA_0016_EMPTY);
									      else{
										       this.setValueState(sap.ui.core.ValueState.Success);
										       pbomSourceFlag=true;
									    	}
									  }
							 });
						   pbomSourceTF.setPlaceholder("Enter Pbom Source");
						   pbomSourceTF.setTooltip("Thia field should be Alphabet or Numeric");
						   batchQuantityLabel = new sap.ui.commons.Label({
							   text     : "Batch Quantity:",
							   required : true,
							   labelFor : "batchquantityTF"
						   });
						   batchQuantityTF = new sap.ui.commons.TextField({
									change : function(){
										batchQuantityFlag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
									       if(currentValue.length>ValidationLimits.ATA_109_PPBOM_BATCHQUANTITY_MAX_LENGTH)
									    	   mbox("ERROR","Batch Quantity",ValidationMessages.ATA_0019_BATCHQUANTITY_LENGTH_MAX_ERROR);
									       else if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
									    	   mbox("ERROR","Batch Quantity",ValidationMessages.ATA_009_NUMERIC);
									       else if (parseInt(currentValue)<=0)
												mbox("ERROR","BatchSize","Please Enter BatchSize Greater than Zero");					       else
									       {
										       this.setValueState(sap.ui.core.ValueState.Success);
										       batchQuantityFlag=true;
									    	}
									  }
						   });
						   batchQuantityTF.setPlaceholder("Enter Batch Quantity");
						   batchQuantityTF.setTooltip("This field should be Numeric");
						
						   BatchSizeLabel = new sap.ui.commons.Label({
							   text : "BatchSize:",
							   required : true,
							   labelFor : "BatchSizeTF"
						   });
						   BatchSizeTF = new sap.ui.commons.TextField({
									change : function() {
										BatchSizeFlag = false;
										var currentValue = this.getValue();
										this.setValueState(sap.ui.core.ValueState.Error);
										if (currentValue.length > ValidationLimits.ATA_170_PPBOM_BatchSize_MAX_LENGTH)
											mbox("ERROR","BatchSize",ValidationMessages. ATA_0094_BATCHSIZE_LENGTH_MAX_ERROR);
										else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
											mbox("ERROR","BatchSize",ValidationMessages.ATA_009_NUMERIC);
										else if (parseInt(currentValue)<=0)
											mbox("ERROR","BatchSize","Please Enter BatchSize Greater than Zero");
										else 
										{
											this.setValueState(sap.ui.core.ValueState.Success);
											BatchSizeFlag = true;
										}
									}
							});
						   BatchSizeTF.setPlaceholder("BatchSize");
						   BatchSizeTF.setTooltip("This field must be numeric value");
						   BatchSizeUomLabel = new sap.ui.commons.Label({
							   text : "BatchSizeUom:",
							   labelFor : "BatchSizeUomCombo"
						   });
						
						   BatchSizeUomCombo= new sap.ui.commons.DropdownBox({
							   change : function(){
								   if(BatchSizeUomCombo.getValue()!="Select"){
									   BatchSizeUomCombo.setValueState(sap.ui.core.ValueState.Success);
									   return true;
								   }
							   }
						   });
						   BatchSizeUomCombo.addItem(new sap.ui.core.ListItem({text : "Select"}));
						
						   batchUomLabel = new sap.ui.commons.Label({
							   text 	: "UOM:",
							   labelFor : "uomTF"
						   });
						
						   pbomUomCombo = new sap.ui.commons.DropdownBox({
							   change : function(){
								   if(pbomUomCombo.getValue()!="Select"){
									   pbomUomCombo.setValueState(sap.ui.core.ValueState.Success);
									   return true;
								   }
							   }
						   });
						   pbomUomCombo.addItem(new sap.ui.core.ListItem({text : "Select"}));
					
						   createPbomButton = new sap.ui.commons.Button({
								   text  : "Add / Modify Pbom",
								   style : sap.ui.commons.ButtonStyle.Accept,
								   press : createPbom
						     }); 
					
						 function ClearFields(){
								 batchQuantityTF.setValue("");
								 BatchSizeTF.setValue("");
								 pbomSourceTF.setValue("");
								 ServerResponse.setText("");
						  }
						
						 deletePbomButton = new sap.ui.commons.Button( {
							  text  : "Remove Pbom",
							  style : sap.ui.commons.ButtonStyle.Accept,
							  press : deletePbom
						  });
						
						pbomNameCombo.attachChange(function() {
						        ClearFields();
								selectedPbomName = pbomNameCombo.getValue();
								selectedPbomRevision = pbomRevisionCombo.getValue();
								console.log("selectedCombo-" + selectedPbomName);
								console.log("selectedPbomRevision-" + selectedPbomRevision);
									if(selectedPbomName!= null && selectedPbomRevision!=null && selectedPbomName!='' && selectedPbomRevision!=''){
										pbomRevisionModel   = new sap.ui.model.json.JSONModel();
										var oAttributeMapData = {};
										oAttributeMapData.EntityName = "Pbom";
										oAttributeMapData.Condition =  [{
											ColumnName : "PbomName",
											Value : selectedPbomName
											},{
												ColumnName : "PbomRevision",
												Value : selectedPbomRevision
										}];
										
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
														console.log('pbomRevisionModel-'+ data);
														pbomRevisionModel.setData({
															PbomRevisionValues : data[0]
														});
													    console.log('pbomRevisionModel-'+ pbomRevisionModel.getJSON());
														sap.ui.getCore().setModel(pbomRevisionModel,"PbomRevisionModel");
														pbomSourceTF.bindValue("PbomRevisionModel>/PbomRevisionValues/Source");
														batchQuantityTF.bindValue("PbomRevisionModel>/PbomRevisionValues/BatchQuantity");
														pbomUomCombo.bindValue("PbomRevisionModel>/PbomRevisionValues/UOM");
														BatchSizeTF.bindValue("PbomRevisionModel>/PbomRevisionValues/BatchSize");
														BatchSizeUomCombo.bindValue("PbomRevisionModel>/PbomRevisionValues/BatchSizeUOM");
													}else{
														BatchSizeUomCombo.setValue("Select");
														pbomUomCombo.setValue("Select");
													}
												},error : function(response) {
													console.log("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														ServerResponse.setText(JSON.stringify(response.responseText));
													else
														ServerResponse.setText("Invalid Service Name");
												    },
											});
					                 }
							});
						    ServerResponse = new sap.ui.commons.TextView({
						    	design : sap.ui.commons.TextViewDesign.H5
						     });
				   }
						
					function verifyInputField(){
							if(!pbomNameFlag || pbomNameCombo.getValue()==''){
								pbomNameCombo.setValueState(sap.ui.core.ValueState.Error);
								 mbox("ERROR","Pbom Name",ValidationMessages.ATA_0016_EMPTY);
								return false;
							}else if(!pbomRevisionFlag || pbomRevisionCombo.getValue()==''){
								pbomRevisionCombo.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","Pbom Revision",ValidationMessages.ATA_0016_EMPTY);
								return false;
							}else if(!batchQuantityFlag || batchQuantityTF.getValue().trim()==''){
								batchQuantityTF.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","Batch Quantity",ValidationMessages.ATA_0016_EMPTY);
								return false;
							} else if(pbomUomCombo.getValue()=="Select"){
								pbomUomCombo.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","UOM","Please Select The UOM");
								return false
							}else if(!BatchSizeFlag || BatchSizeTF.getValue().trim()==''){
								BatchSizeTF.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","Batch Size",ValidationMessages.ATA_0016_EMPTY);
								return false;
							} else if(BatchSizeUomCombo.getValue()=="Select"){
								BatchSizeUomCombo.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","Batch Size Uom","Please Select The Batch Size Uom");
								return false;
							}else if(pbomUomCombo.getValue()==''){
								pbomUomCombo.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","UOM",ValidationMessages.ATA_0016_EMPTY);
								return false;
							}
								return true;
						}
						
						// this function is use to create pbom 
					function createPbom() {
							var createJSONData	= {};
							var data 			= {};
							var pbomName 		= pbomNameCombo.getValue().trim();
							var pbomRevision 	= pbomRevisionCombo.getValue();
							objectKeyGlobal=pbomName+"__"+pbomRevision;
							if (verifyInputField()) {
								data.PbomName       = pbomName;
								data.PbomRevision   = parseInt(pbomRevision);
								data.Source 		= pbomSourceTF.getValue();
								data.BatchQuantity  = parseInt(batchQuantityTF.getValue());
								data.BatchSize      = parseInt(BatchSizeTF.getValue());
								data.BatchSizeUOM   = BatchSizeUomCombo.getValue();
								data.UOM            = pbomUomCombo.getValue();
								createJSONData.EntityName     = "Pbom";
								createJSONData.SessionUser    = sessionUserId;
								createJSONData.JSONEntityData = data;
								createJSONData.KeyData = {
									PbomName : pbomName,
									PbomRevision:parseInt(pbomRevision)
								};
								ENTITY_BASED_KEY=createJSONData.KeyData;
								
								createJSONData.schemaName = schemaPackName;
								createJSONData.cdsName    = cdsName;
								
								$.ajax({
										type       : "POST",
										url        : "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
										contentType: "application/json",
										data       : JSON.stringify(createJSONData),
										dataType   : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
										success    : function(response) {
											console.log("Result==>",response);							
											ServerResponse.setText(response);
											refreshPboms();						 
										},error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
										},
								});
					
							}else{
								ServerResponse.setText("Please correct the input fields.");
							}
					 }
					function refreshPboms(){
							var viewData        = {};
							viewData.EntityName = "Pbom";
							viewData.Projection = {
									PbomName     : true,
									PbomRevision : true
							};
							viewData.OrderBy = [ {
								ColumnName : "PbomName",
								Desc:false
							}];
							
							viewData.schemaName = schemaPackName;
							viewData.cdsName    = cdsName;
							
							$.ajax({
									type       : "POST",
									url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType: "application/json",
									data       : JSON.stringify(viewData),
									dataType   : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
									success    : function(data) {
											var pbomModel = new sap.ui.model.json.JSONModel();  
												var modifiedPbom=getEntityKey(data);
													pbomModel.setData({pbomRows : modifiedPbom});
													sap.ui.getCore().setModel(pbomModel,"pbomModel");
							
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
						   });
					 }
					function getEntityKey(data) {
						var resultArray=[];
						for (var index = 0; index < data.length; index++) {
							var result = "";
						for ( var key in data[index]) {
							if(result === "")
								result = result + data[index][key];
							else
								result = result +"__"+data[index][key];
						}
						resultArray[index]={PbomId:result};
						}
						return resultArray;
					}
					
				  function deletePbom() {
						var deleteJSONData 			= {};
						var pbomName 				= pbomNameCombo.getValue();
						var pbomRevision		    = pbomRevisionCombo.getValue();
						objectKeyGlobal				= pbomName+"__"+pbomRevision;
						deleteJSONData.EntityName   = "Pbom";
						deleteJSONData.SessionUser  = sessionUserId;
						deleteJSONData.KeyData = {
								PbomName : pbomName,
								PbomRevision:parseInt(pbomRevision)
						};
				
						ENTITY_BASED_KEY=deleteJSONData.KeyData;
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
									refreshPboms();
									pbomRevisionCombo.setValue("");
									pbomSourceTF.setValue("");
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						});
				 }
				
					
				
				function setLayouts()  {
						pbomModificationLayout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width	    : '680px',
							columns     : 5,
							widths      : [ '160px', '160px', '150px', '150px', '50px' ]
						});
						pbomModificationLayout.createRow(pbomNameComboLebel, pbomNameCombo);
						pbomModificationLayout.createRow(pbomRevisionLabel, pbomRevisionCombo);
						pbomModificationLayout.createRow(batchQuantityLabel, batchQuantityTF);
					
						pbomModificationLayout.createRow(batchUomLabel, pbomUomCombo);
						pbomModificationLayout.createRow(BatchSizeLabel, BatchSizeTF);
						pbomModificationLayout.createRow(BatchSizeUomLabel, BatchSizeUomCombo);
						pbomModificationLayout.createRow(pbomSourceLabel, pbomSourceTF);
						pbomModificationLayout.createRow(createPbomButton,deletePbomButton);
						
						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(4);
						serverResponseMLC.addContent(ServerResponse);
						pbomModificationLayout.createRow(serverResponseMLC);
						
				}
					  return pbomModificationLayout;
		    }
	 });
