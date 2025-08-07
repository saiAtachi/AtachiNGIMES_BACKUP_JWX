
var simulationEntityName = "";
sap.ui
        .jsview(
                "problem.base.simulation.simulation_modification",
                {
                  getControllerName: function() {
                    return "problem.base.simulation.simulation_modification";
                  },
                  createContent: function(oController) {
                	     var count=0;
                         var a=0,b=0; 
                         var counter=0;
                	  
                	     var simulationModificationLayout = new sap.ui.commons.layout.MatrixLayout(
                                 {
                                   layoutFixed: true,
                                   width: '1000px'
                                   });
                	     
                	     console.log("simulationKeyGlobal",simulationKeyGlobal);
                	     
                 	   var IdsetTimeout=null;
                       var IdsetTimeout2=null;
                       var setInterval=null;
                       var setInterval2=null;

                	     
                	     var serverResponseTV = sap.ui.getCore().byId("Bom_serverResponseTV");
                       if (serverResponseTV === undefined)
                         serverResponseTV = new sap.ui.commons.TextView({
                           id: 'Bom_serverResponseTV'});
                       
                       
                       
                       var unitStatusCombo = sap.ui.getCore().byId("UnitCheck_UnitStatus");
                       if (unitStatusCombo === undefined)
                       unitStatusCombo = new sap.ui.commons.DropdownBox("UnitCheck_UnitStatus", {
                       tooltip : "UnitStatus",change: function(oEvent)
                       { }
                       });
                       unitStatusCombo.setPlaceholder("Select Unit Status Key");
                       unitStatusCombo.attachChange(function() {     
                       });                                     
                       unitStatusTemplate = new sap.ui.core.ListItem({
                         text : "{unitStatusModel>UnitKey}"
                       });
                       
                    var viewData = {};
               		viewData.EntityName = "RuntimeUnitStatus";
               	    //viewData.Match      = {UnitKey : {UnitNumber :unitNumber}};
               	    viewData.Condition = [{ColumnName : "Status",Value :"UNIT_QUEUED"},{ColumnName : "CurrentOperationName",Value :"Receiving"}];
               	    viewData.Projection = {UnitKey:{UnitNumber: true}};
               		$
               			.ajax({
               				type : "POST",
               				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
               			contentType : "application/json",
               			data : JSON.stringify(viewData),
               			dataType : "json",
               			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(runtimeUnit) {
               				for(var i=0;i<runtimeUnit.length;i++)
               					unitStatusCombo.addItem(new sap.ui.core.ListItem({text: runtimeUnit[i].UnitKey.UnitNumber}));
               			}
               			});
                       
                       var bomStatusTemplate = new sap.ui.core.ListItem({
                         text : "{bomStatusModel>OrderNumber}"
                       });
                       
                       var bomStatusCombo = sap.ui.getCore().byId("Order_BomStatus");
                       if (bomStatusCombo === undefined)
                       bomStatusCombo = new sap.ui.commons.DropdownBox("Order_BomStatus", {
                         tooltip : "BomStatus",change: function(oEvent)
                         {   }
                         });
                       bomStatusCombo.setPlaceholder("Select Unit Status Key");
                       bomStatusCombo.attachChange(function() {     
                       });
                       
                       switch(simulationKeyGlobal)
                	     {
                	     case "CreateBom":{
                	    	        serverResponseTV.setText("");
                            	    simulationModificationLayout.removeAllRows();
                            	    var enteredTextlbl = new sap.ui.commons.Label();
                                    enteredTextlbl.setText("Enter No of Units");
                                     var enteredText = sap.ui.getCore().byId("enteredTextValue");
                                     if (enteredText === undefined)
                                       enteredText = new sap.ui.commons.TextField({
                                         id: 'enteredTextValue'});
                                     var createBom = new sap.ui.commons.Button({
                                     text : "CreateItems",style : sap.ui.commons.ButtonStyle.Accept,tooltip : "Create Bom,BomItems,Parts,Order,OrederItems,Units",
                                     press:oController.createBom});
                                     simulationModificationLayout.createRow(enteredTextlbl,enteredText,createBom);
                                     serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                     serverResponseMLC.setColSpan(1);    
                                     serverResponseMLC.addContent(serverResponseTV);                         
                                     simulationModificationLayout.createRow(serverResponseMLC);    
                                     
                	       break;
                	     }case "MultipleUnitwithFail":{
                	                   serverResponseTV.setText("");
                            	       simulationModificationLayout.removeAllRows();
                            	       var enteredTextlbl = new sap.ui.commons.Label();
                            	       enteredTextlbl.setText("Enter Number of Units");            
                                        var enteredText = sap.ui.getCore().byId("unitStatus_enteredTextValue");
                                        if (enteredText === undefined)
                                         enteredText = new sap.ui.commons.TextField({
                                         id: 'unitStatus_enteredTextValue'});
                            	         var allUnitCheck = new sap.ui.commons.Button({
                            	         text : "AllUnitCheckFail",style : sap.ui.commons.ButtonStyle.Accept,tooltip : "Check All the Unit with Fail",
                            	         press:oController.multipleunitCheck
                            	         });                            	      
                            	         simulationModificationLayout.createRow(enteredTextlbl,enteredText,allUnitCheck);
	                            	        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	                            	       serverResponseMLC.setColSpan(1);    
	                            	       serverResponseMLC.addContent(serverResponseTV);    
	                            	       simulationModificationLayout.createRow(serverResponseMLC);
                    	       
                	      break;
                	     }
                	     case "MultipleUnitwithPass":{    
                	                 serverResponseTV.setText("");
                          	       simulationModificationLayout.removeAllRows();
                                   var enteredTextlbl = new sap.ui.commons.Label();
                                   enteredTextlbl.setText("Enter Number of Units");            
                                   var enteredText = sap.ui.getCore().byId("multi_enteredTextValue");
                                   if (enteredText === undefined)
                                     enteredText = new sap.ui.commons.TextField({
                                       id: 'multi_enteredTextValue'});
                                   var allUnitCheckwithPass = new sap.ui.commons.Button({
                                     text : "AllUnitCheck",style : sap.ui.commons.ButtonStyle.Accept,tooltip : "Check All the Unit with Pass",
                                     press:oController.multipleunitCheckwithpass
                                     });                                    
                                   simulationModificationLayout.createRow(enteredTextlbl,enteredText,allUnitCheckwithPass);
                                   serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                   serverResponseMLC.setColSpan(1);    
                                   serverResponseMLC.addContent(serverResponseTV);    
                                   simulationModificationLayout.createRow(serverResponseMLC);
                         
                         break;
                       }
                	     case "OneUnitwithPass":{
                	                   serverResponseTV.setText("");
                                     simulationModificationLayout.removeAllRows();
                                     var enteredTextlbl = new sap.ui.commons.Label();
                                     enteredTextlbl.setText("Select Unit");     
                                     //getUnitStaus();
                                     var oneUnitCheck = new sap.ui.commons.Button({
                                       text : "OneUnitCheck",style : sap.ui.commons.ButtonStyle.Accept,tooltip : "Check for One Unit with Pass",
                                       press:oController.unitCheck
                                       });                                   
                                     simulationModificationLayout.createRow(enteredTextlbl,unitStatusCombo,oneUnitCheck);
                                     serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                     serverResponseMLC.setColSpan(1);    
                                     serverResponseMLC.addContent(serverResponseTV);    
                                     simulationModificationLayout.createRow(serverResponseMLC);
                         
                         break;
                       }
                	     case "CreateDCS":{
		                	               serverResponseTV.setText("");
		                	       	       lastSerialNumber =0;
		                	       	       var dcsName = null;
		                        	       var runtimeDCS = null;
		                        	       var SHOPFLOOR_DCS_UNIT_KEY;
		                        	       var enteredText = new sap.ui.commons.TextField();
		                        	       var dcsComboBox1 = new sap.ui.commons.DropdownBox();
		                        	     
		                        	        Init();
                        	       			var searchDCSButton = new sap.ui.commons.Button({
                        	    	   		text: "createDCS",
                        	    	   		style : sap.ui.commons.ButtonStyle.Accept,
                        	    	   		press: function() {
                        	    	   			dcsName=dcsComboBox1.getValue();
                        	    	   			console.log("dcsName",dcsName);
                        	    	   			for(var ind=0;ind<parseInt(enteredText.getValue());ind++)
                        	    	   			{
                        	    	   		    //dcsName=this.getValue();
                        	    	   			var viewData1 = {};
                        	    	   		 	viewData1.EntityName = "RuntimeUnitStatus";
                        	    	   		    viewData1.Condition = [{ColumnName : "Status",Value :"UNIT_QUEUED",ConType:"and"},{ColumnName : "CurrentOperationName",Value :"Receiving"}];
                        	    	   		    viewData1.Projection = {UnitKey:{UnitKey: true}};
                        	    	   			$.ajax({
                        	    	   				type : "POST",
                        	    					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        	    				contentType : "application/json",
                        	    				data : JSON.stringify(viewData1),
                        	    				dataType : "json",
                        	    				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitvalue) {
                        	    					/*for(var unit=0;unit<parseInt(enteredText.getValue());unit++)
                        	    					{*/
                        	    					SHOPFLOOR_DCS_UNIT_KEY=unitvalue[0].UnitKey.UnitKey;
	                        	     		console.log("SHOPFLOOR_DCS_UNIT_KEY"+SHOPFLOOR_DCS_UNIT_KEY);
	        								var viewData = {};
	        								viewData.EntityName = "DataCollectionSetAttribute";
	        								viewData.Condition = [ {
        									ColumnName : "DcsName",Value : dcsName} ];
        								    viewData.Projection = {
        									AttributeName : true,
        									AttributeType : true,
        									Length : true,
        									Precision : true,
        									LowerLimit : true,
        									UpperLimit : true,
        									DefaultValue : true
        								};
        								$
        										.ajax({
        											type : "POST",
        											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
        											contentType : "application/json",
        											data : JSON.stringify(viewData),
        											dataType : "json",
        											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
        												var dcsCols = data;
        												if (data != null&& data.length > 0) {
        													var firstColumn = [ {
        														"AttributeName" : "SerialNumber",
        														"ModifiedAttributeName" : "SerialNumber"
        													} ];
        													for (var index = 0; dcsCols.length > index; index++) {
        														var currentRow = dcsCols[index];
        														if (currentRow.AttributeName != null
        																&& currentRow.LowerLimit != null
        																&& currentRow.UpperLimit != null) {
        															dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
        																	+ "["
        																	+ currentRow.LowerLimit
        																	+ " - "
        																	+ currentRow.UpperLimit
        																	+ ","
        																	+ "Def:"
        																	+ currentRow.DefaultValue
        																	+ "]";
        															firstColumn
        																	.push(dcsCols[index]);
        														} else if (currentRow.AttributeName != null) {
        															dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
        																	+ "["
        																	+ "Def:"
        																	+ currentRow.DefaultValue
        																	+ "]";
        															firstColumn
        																	.push(dcsCols[index]);
        														}

        														if (currentRow.AttributeType != null
        																&& currentRow.AttributeType == "LocalDate")

        														{
        															dateAttributes[dateAttributes.length] = currentRow.AttributeName;
        														}
        													}
        													dcsCols = firstColumn;
        													runtimeDCS = dcsCols;
        													console.log("dcsCols",dcsCols);
        													runtimedcschecking(runtimeDCS,SHOPFLOOR_DCS_UNIT_KEY,dcsName);
        													}
        											}
        											});
                        	    	   		
                        	    				//}
                        	    				
                        	    				}});
                        	    	   		}
                        	           }
                        	       			
                        	      });
                        	       
                        	     simulationModificationLayout.createRow(dcsComboBox1,enteredText,searchDCSButton);
                                 serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                 serverResponseMLC.setColSpan(1);    
                                 simulationModificationLayout.createRow(serverResponseTV);
                         
                         break;
                       }
                	     case "StartThread":{              	           
                	           var serverResponseTV1 = sap.ui.getCore().byId("Thread_serverResponseTV");
                             if (serverResponseTV1 === undefined)
                               serverResponseTV1 = new sap.ui.commons.TextView({
                                 id: 'Thread_serverResponseTV'});
                             
                             serverResponseTV1.setText("");
                	           var threadDcs = new sap.ui.commons.Button({
                               text : "Calling Thread",
                               style : sap.ui.commons.ButtonStyle.Accept,
                               press: threadStartfunction
                             
                             });
                             
                             
                             var Threadstop = new sap.ui.commons.Button({
                               text : "Stop Thread",
                               style : sap.ui.commons.ButtonStyle.Accept,
                               press: stopThread
                             
                             });                             
                	           simulationModificationLayout.createRow(threadDcs,Threadstop);
                             serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                             serverResponseMLC.setColSpan(1);    
                             simulationModificationLayout.createRow(serverResponseTV1);
                       break;
                         }
                	     case "DeleteWorkOrder":{     
                	                 serverResponseTV.setText("");
                          	       var deleteBom = new sap.ui.commons.Button({
                          	         text  : "DeleteItems",style : sap.ui.commons.ButtonStyle.Accept,tooltip : "Order,OrederItems,Units,UnitHistory,Log",
                          	         press : deleteworkOrder});                          	       
                          	       getBomStaus();     
                          	       simulationModificationLayout.createRow(bomStatusCombo,deleteBom);
                          	       serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                          	       serverResponseMLC.setColSpan(1);    
                          	       simulationModificationLayout.createRow(serverResponseTV);
                          	     
                         break;
                           }
                	     
                	     }
                       function deleteworkOrder()
                       {
                    	  /* var oAttributeMapData = {};
                      		oAttributeMapData.EntityName = "Unit";
                      		//oAttributeMapData.Match      = {ConfigurationAttribute : {AttributeName : "DataCollectionSet"}};
                      		oAttributeMapData.Projection = {OrderNumber:true};
                      		//oAttributeMapData.Condition =  [{ColumnName : "ConfigurationName",Value:1,ConType:"and"}
                      		//,{ColumnName : "EntityName",Value: ['Receiving','Assembly']}];
                      		$.ajax({type : "POST",url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                      		contentType : "application/json",
                      		data : JSON.stringify(oAttributeMapData),
                      		dataType : "json",
                      		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data)
                      		{
                      			for(var i=0;i<data.length;i++)
                      			bomStatusCombo.addItem(new sap.ui.core.ListItem({text: data[i].OrderNumber}));                       			
                      		}
                      		});*/
                       }
                       function getBomStaus()
                       {
                        	var oAttributeMapData = {};
                       		oAttributeMapData.EntityName = "Orders";
                       		//oAttributeMapData.Match      = {ConfigurationAttribute : {AttributeName : "DataCollectionSet"}};
                       		oAttributeMapData.Projection = {OrderNumber:true};
                       		//oAttributeMapData.Condition =  [{ColumnName : "ConfigurationName",Value:1,ConType:"and"}
                       		//,{ColumnName : "EntityName",Value: ['Receiving','Assembly']}];
                       		$.ajax({type : "POST",url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                       		contentType : "application/json",
                       		data : JSON.stringify(oAttributeMapData),
                       		dataType : "json",
                       		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data)
                       		{
                       			for(var i=0;i<data.length;i++)
                       			bomStatusCombo.addItem(new sap.ui.core.ListItem({text: data[i].OrderNumber}));                       			
                       		}
                       		});
                       		
                         /* var bomStatusModel        =  new sap.ui.model.json.JSONModel(); 
                           $.get(capaService+ "/distinctWorkOrders",
                             function(value){
                                console.log("d",value);
                                bomStatusModel.setData({bomstatusRows :value});
                                bomStatusCombo.setModel(bomStatusModel,"bomStatusModel");
                                bomStatusCombo.bindItems("bomStatusModel>/bomstatusRows/d/results",bomStatusTemplate);
                         },"json"); */         
                       }
                      /* function //getUnitStaus()
                       {
                          var unitStatusModel        =  new sap.ui.model.json.JSONModel(); 
                           $.get(capaService+ "/getUnitsvaluestarted",
                             function(value){
                                console.log("d",value);
                                unitStatusModel.setData({unitstatusRows :value});
                                unitStatusCombo.setModel(unitStatusModel,"unitStatusModel");
                                unitStatusCombo.bindItems("unitStatusModel>/unitstatusRows/d/results",unitStatusTemplate);
                         },"json");                                         
                       }
                       */
                       function runtimedcschecking(runtimeDCS,SHOPFLOOR_DCS_UNIT_KEY,dcsName)
                       {//,dcsName
                    	   			console.log("Saving data inprograss...");
									var saveFlag = true;
									console.log("runtimeDCS",runtimeDCS);
									try {
										if (runtimeDCS != null) {
											var dcsData = {};
											for (var index = 0; index < runtimeDCS.length; index++) {
											console.log("index DCS="+ index);
											var cureentDCSObj = runtimeDCS[index];
											var attributeName = cureentDCSObj.AttributeName;
											console.log("attributeName",attributeName);
											var attributeType = cureentDCSObj.AttributeType;
											if (attributeName != null&& attributeName != ""&& attributeName != "SerialNumber") 
											{
												    var ItemValue = runtimeDCS[index].DefaultValue;
												    console.log("ItemValue",ItemValue);
													//var textTF = sap.ui.getCore().byId(attributeName);
													//var ItemValue = textTF.getValue();
													if (ItemValue != null&& ItemValue != "") 
													{
															switch (attributeType) {
																case "String":
																	if (ItemValue.length <= cureentDCSObj.Length) 
																	{
																		dcsData[attributeName] = ItemValue;
																		
																	} else 
																	{
																		//textTF.setValueState(sap.ui.core.ValueState.Error);
																		console.log(sap.ui.core.ValueState.Error);
																		console.log(cureentDCSObj.Length+ " characters only allowed for "+ attributeName);
																	    saveFlag = false;
																	}
																	break;
																    case "Integer":
																		var currentValue = parseInt(ItemValue);
																		console.log("sample",cureentDCSObj.LowerLimit,cureentDCSObj.UpperLimit);
																		var randomvalue = parseInt(getRandomInt(parseInt(cureentDCSObj.LowerLimit), parseInt(cureentDCSObj.UpperLimit)));
																		console.log("randomvalue1",randomvalue);
																		var lowVal = cureentDCSObj.LowerLimit;
																		var upVal = cureentDCSObj.UpperLimit;
																		dcsData[attributeName] = parseInt(randomvalue);
																		if (currentValue >= lowVal&& currentValue <= upVal) {
																			console.log("oK1");
																		} else
																		{
																			console.log("nOK21");
																			checkAndCreateNCRLog(dcsName,attributeName,currentValue,lowVal,upVal);
																		}
																		break;
																		case "Boolean":
																			dcsData[attributeName] = stringToBoolean(ItemValue);
																			break;
																		case "DecimalFloat":
																			var currentValue = parseFloat(ItemValue);
																			console.log("sample",cureentDCSObj.LowerLimit,cureentDCSObj.UpperLimit);
																			var randomvalue = getRandomInt(parseInt(cureentDCSObj.LowerLimit), parseInt(cureentDCSObj.UpperLimit));
																			console.log("randomvalue1",randomvalue);
																			//var randomvalue = parseFloat(getRandomInt(cureentDCSObj.LowerLimit, runtimeDCS[index].UpperLimit));
																			var lowVal = parseFloat(cureentDCSObj.LowerLimit);
																			var upVal = parseFloat(cureentDCSObj.UpperLimit);
																			dcsData[attributeName] = parseFloat(randomvalue);
																			if (currentValue >= lowVal&& currentValue <= upVal) {
																				console.log("OK2");
																			} else {
																				console.log("nOK2");
																				checkAndCreateNCRLog(dcsName,attributeName,currentValue,lowVal,upVal);
																			}
																			break;
																		case "LocalDate":
																			dcsData[attributeName] = new Date(ItemValue);
																			break;
																		default:
																			console.log("Problem in the dataType= "+ attributeType+ " and its name = "+ attributeName);
																		}
																	}
																}

															}
															if (saveFlag) {

																dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
																var viewData = {};
																viewData.EntityName = dcsName;
																viewData.Cmd = "ADD";
																viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
																viewData.JSONData = dcsData;
																$.ajax({
																			type : "POST",
																			url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",
																			contentType : "application/json",data : JSON.stringify(viewData),
																			dataType : "json",beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																					data) {
																				console.log("result..",data);
																				console.log(data);
																				//initializeGrid();

																			}
																		});

															}
														}
													} catch (exception) {
														console.log("Error:"+ exception.message);
													}

                       }
                       function stringToBoolean(string) {
                         switch (string.toLowerCase()) {
                         case "true":
                         case "yes":
                         case "1":
                           return true;
                         case "false":
                         case "no":
                         case "0":
                         case null:
                           return false;
                         default:
                           return Boolean(string);
                         }
                       }
                       
                       function getRandomInt(min, max) {
                         return Math.floor(Math.random() * (max - min)) + min;
                       }                      
                     
                      function Init(){
                    	var oAttributeMapData = {};
                   		oAttributeMapData.EntityName = "ConfigurationValues";
                   		oAttributeMapData.Match      = {ConfigurationAttribute : {AttributeName : "DataCollectionSet"}};
                   		oAttributeMapData.Projection = {AttributeValues:true,ConfigurationAttribute:{AttributeName:true}};
                   		oAttributeMapData.Condition =  [{ColumnName : "ConfigurationName",Value:1,ConType:"and"}
                   		,{ColumnName : "EntityName",Value: ['Receiving','Assembly']}];
                   		$.ajax({type : "POST",url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                   		contentType : "application/json",
                   		data : JSON.stringify(oAttributeMapData),
                   		dataType : "json",
                   		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data)
                   		{
                   			console.log("sample");
                   			var results =data;
                   			for (var index = 0; index < results.length; index++) {
                               /* if(results[index].ConfigurationAttribute.AttributeName=="DataCollectionSet") 
                                {*/
                                   var configDCSString = results[index].AttributeValues;
                                   var configDCSStringArray = configDCSString.split(";");
                                   for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) 
                                   { 
                                      dcsComboBox1.addItem(new sap.ui.core.ListItem({text: configDCSStringArray[indexDCS]}));
                                   }
                               // }
                             }
                   		}
                   		});
                    	  /*
                      $.get(capaService
                              + "/getAttributeValues(configNameParam='"
                              + '1'
                              + "',entityNameParam='"
                              + 'Receiving' + "')",
                      function(data) {
                        var results = data.d.results;
                        if (results != null && results.length > 0) 
                        {
                            for (var index = 0; index < results.length; index++) {
                            if(results[index].AttributeType=="DataCollectionSet") 
                            {
                               var configDCSString = results[index].AttributeValues;
                               var configDCSStringArray = configDCSString.split(";");
                               for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) 
                               { 
                                  dcsComboBox1.addItem(new sap.ui.core.ListItem({text: configDCSStringArray[indexDCS]}));
                                 
                               }
                            }
                            }
                            }
                      }, "json");*/
                      }
                      
                      
                      
                      

                 
                      function threadStartfunction()
                      {
                      thread1(a,b);
                     /* thread3();
                      thread5();
                      thread7();*/

                      //threadinterval();
                      //threadinterval2();
                      }

             /*     function threadinterval()
                  { 
                    setIntervalvalue=setInterval('threadinterval1()', 500);
                  }

                  function threadinterval1()
                  {
                    console.log("samplefadsfadfafasd");
                  }

                  function threadinterval2()
                  {
                    // clearInterval(setInterval2);
                    console.log("sample1");
                    clearInterval(setIntervalvalue2);
                    setIntervalvalue2=setInterval(threadinterval3(),100);
                  }

                  function threadinterval3()
                  {
                    console.log("sample1");
                  }
*/

                      function thread1(a,b)
                      {
                           console.log("ok");
                           console.log("counter"+counter);
                          // oController.createMultipleBom();
                          if(counter>10)
                          {
                        	  clearTimeout(IdsetTimeout);
                        	  counter=0;
                          }
                          else
                          {   
                        	  counter=counter+1;
                        	  IdsetTimeout=setTimeout(thread2(a,b),1000);
                          }
                           
                      }

                      function thread2(a,b)
                      {
                            console.log("Notok");
                            //oController.multipleunitCheckwith();
                            //oController.multipleunitCheckwithpassthread();
                            thread1(a,b);
                      }
                      function thread3()
                      {
                         IdsetTimeout2=setTimeout(thread4,30000);
                      }

                      function thread4()
                      {
                        count=count+1;
                        console.log("thread2"+count);
                        thread3();
                      }

                      function thread5()
                      {
                        IdsetTimeout3=setTimeout(thread6,30000);
                      }

                      function thread6()
                      {
                     
                        console.log("thread3"+count);
                        count=count+1;
                        thread5();
                      }

                      function thread7()
                      {
                        IdsetTimeout4=setTimeout(thread8,30000);
                      }
                      function thread8()
                      {
                        console.log("thread4"+count);
                        count=count+1;
                        thread7();
                      }

                      
                      
                      function stopThread()
                      {
                       // clearInterval(setIntervalvalue);
                        //clearInterval(setIntervalvalue2);
                      //  clearInterval(IdsetTimeout3);
                       // clearInterval(IdsetTimeout4);
                        clearTimeout(IdsetTimeout);
                       // clearTimeout(IdsetTimeout2);
                      }
                      
                      
                      
                       return simulationModificationLayout;
                  }});
