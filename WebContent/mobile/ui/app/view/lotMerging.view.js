sap.ui.jsview("app.view.lotMerging", {

	getControllerName : function() {
		return "app.view.lotMerging";
	},
	createContent : function(oController) {
		UnitNumber       =  null;
	    ChildLotNumber   =  null;
	    LotQuantity      =  null; 
	    Ancestor         =  null;
		var rPage = new sap.m.Page({
			title:"LotMerging ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			showNavButton : true,
			navButtonTap : function() {
				 if(saveLaunchPad!="" ){
						app.to("launchPad");
					}
					else{
					app.to("screenSelection");
					}
			},
			content : getControls()
		}).addStyleClass("BackgroundStyle");

		return rPage;
		function getControls() {
			var vbox = new sap.m.VBox({
				items : [

					  
						lotMergingLabel = new sap.m.Text({text:"Lot Number:"}).addStyleClass("label1"),
						lotMergingTF	= new sap.m.SearchField({width:'250px',placeholder:"Enter Lot Number",
						liveChange:function(){lotsvalueData(lotMergingTF.getValue());		}				
						}),
						lotQuantityLabel = new sap.m.Text({text:"Planned Quantiy:"}).addStyleClass("label1"),
						lotQuantityTF	= new sap.m.Input({width:'250px'
						}),
						remainingQtyLabel = new sap.m.Text({text:"Merged Quantity:"}).addStyleClass("label1"),
						remainingQtyTF	= new sap.m.Input({width:'250px'
						}),
						mergeLotButton = new sap.m.Button({text: 'Lot Merging', 
		                        type: sap.m.ButtonType.Accept
		                        ,press: mergeLotDetails
		                      }).addStyleClass("buttonStyle"), 
		                panel =   new sap.m.Panel({
		                             
				           content: [ 
		                     lotsContentDataTable = new sap.m.Table({
			      				    growing : true,
			      				    growingThreshold: 4,
			      				    width : "800px",
			      				    inset : false,
			      				    mode: "SingleSelectLeft",
			      				    showUnread : true,
			      				    growingScrollToLoad : false,
			      				    selectionChange:function(oEvent) {			      				    	
			      				    	var oSelectedItem = oEvent.getParameter("listItem");			      						
			      						var unitKey = oSelectedItem.getBindingContext().getProperty("UnitKey/UnitNumber");
			      						console.log(unitKey);			      						
			      						 var MergedWithParent   =  oSelectedItem.getBindingContext().getProperty("MergedWithParent");
			      						 if(MergedWithParent=="FALSE")
			      						 {  
			      							    mergeLotButton.setEnabled(true);
			      						        UnitNumber       =  oSelectedItem.getBindingContext().getProperty("UnitKey/UnitNumber");
			      				      	        ChildLotNumber   =  oSelectedItem.getBindingContext().getProperty("ChildLotNumber");
			      				      	        LotQuantity      =  oSelectedItem.getBindingContext().getProperty("LotQuantity");
			      				      	        Ancestor         =  oSelectedItem.getBindingContext().getProperty("Ancestor");			      				      	    
			      						 }
			      						 else
			      						{
			      							  mergeLotButton.setEnabled(false);
				      						  UnitNumber       =  null;
			      				      	      ChildLotNumber   =  null;
			      				      	      LotQuantity      =  null; 
			      				      	      Ancestor         =  null;
			      						}
			      				    }
			      				    })
		                     ],
		                        width: screen.width+"px",
		                       
		                        }),
		                        scroll = new sap.m.ScrollContainer({
						 				  
		                       	 width : screen.width+"px",
		                            horizontal : true,
		                            vertical : true,
		                            		                            	 
						 					  
						 					}),
						 					scroll.addContent(lotsContentDataTable),
						],
				justifyContent : sap.m.FlexJustifyContent.Start,
				alignItems : sap.m.FlexAlignItems.Center
			});
			
			      lotQuantityTF.setEnabled(false);			     
			      remainingQtyTF.setEnabled(false);
			      mergeLotButton.setEnabled(false);
			      lotsContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "UnitNumber"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			      
			      lotsContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ChildLotNumber"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			      
			      lotsContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "MergedWithParent"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      }));
			      
			      lotsContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "LotQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			 
			      lotsContentDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Ancestor"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 			 
		    
			     
			      
			      lotTemplate = new sap.m.ColumnListItem({
			    		type : "Navigation",
			    		unread : false,
			    		vAlign : "Middle",
			    		cells : [
			    		         new sap.m.Text({
			    		        	 text : "{UnitKey/UnitNumber}",
			    		        	 wrapping : false
			    		         }),
			    		         new sap.m.Text({
			    		        	 text: "{ChildLotNumber}",
			    		        	 wrapping : false
			    		         }),
			    		         new sap.m.Text({
			    		        	 text: "{MergedWithParent}",
			    		        	 wrapping : false
			    		         }), 
			    		         new sap.m.Text({
			    		        	 text: "{LotQuantity}",
			    		        	 wrapping : false
			    		         }), 
			    		         new sap.m.Text({
			    		        	 text: "{Ancestor}",
			    		        	 wrapping : false
			    		         })
			    		         ]
			    	});
			      function clearFields()
			      {
			    	   lotQuantityTF.setValue("");						
					   remainingQtyTF.setValue("");
					   //lotsContentDataTable.removeAllColumns();
			    	   //lotsContentDataTable.destroyColumns(); 
			    	   lotsContentDataTable.unbindAggregation();			    	  
			      }
			      function lotsvalueData(unitNumber)
			      {
			      	         var lotModel = new sap.ui.model.json.JSONModel();
			      	         // lotsContentDataTable.destroyNoData();
			            	 clearFields();
			      	         var viewData = {};
			      			 viewData.EntityName = "LotContents";
			      			 if(unitNumber!=null)
			      			 viewData.Match      = {UnitKey : {UnitNumber :unitNumber}/*,MergedAtOperation:CONTEXT_OBJECT.OperationName*/};
			      			 viewData.Projection = {UnitKey:{UnitNumber:true,OrderItemObj:{Quantity:true}},
			      					               ChildLotNumber:true,MergedWithParent:true,LotQuantity:true,Ancestor:true};
			      	  		 $.ajax({
			      			type : "POST",
			      			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
			      			contentType : "application/json",
			      			data : JSON.stringify(viewData),dataType : "json",
			      			success : function(unitDatavalue) 
			      			{   
			      				if(unitDatavalue==null ||unitDatavalue==''){
			      					//lotsContentDataTable.destroyNoData();
			      					//lotsContentDataTable.clearSelection();
			      					sap.m.MessageToast.show("Lot Not Found On Operation-"+CONTEXT_OBJECT.OperationName);
			      					
			      					//ServerResponse.setText("Lot Not Found On Operation-"+CONTEXT_OBJECT.OperationName);
			      				}else{
			      					lotQuantityTF.setValue(unitDatavalue[0].UnitKey.OrderItemObj.Quantity);
			      				var remaing =0;
			      				for(var i=0;i<unitDatavalue.length;i++)
			      					{
			      					if(unitDatavalue[i].MergedWithParent=="TRUE")
			      					    remaing= remaing+parseFloat(unitDatavalue[i].LotQuantity);
			      					}
			      				remainingQtyTF.setValue(remaing);		
			      				/*
			      				lotModel.setData({contextRows: unitDatavalue});
			      				lotsContentDataTable.setModel(lotModel);
			      				lotsContentDataTable.bindRows("/contextRows/entries");*/

			      				lotModel.setData({contextRows: unitDatavalue});
			      				lotsContentDataTable.setModel(lotModel);
			      				lotsContentDataTable.bindAggregation("items", { path: "/contextRows", template : lotTemplate});
			      				 
			      				}
			      		},error : function(response) {
			      			sap.m.MessageToast.show("Request Failed==>",response);
			      			if (response.responseText.indexOf('<html>') == -1)
			      				sap.m.MessageToast.show(JSON.stringify(response.responseText));
			      			else
			      				sap.m.MessageToast.show(JSON.stringify(response.responseText));
			      		
			             }
			      	
			      	});
			      	
			      }

			      
			       function mergeLotDetails()
			       {
			    	    console.log(UnitNumber);
			      	    console.log(ChildLotNumber);
			      	    console.log(LotQuantity);			      	
			      	    console.log(Ancestor);
			      	    //var WorkFlowName   =  data.getProperty("UnitKey/PartKey/SpecificationName/WorkFlowName/WorkflowName",index);	
			      	   
			      	    var lotsData ={};
			      	    var createJSONData={};
			      	    lotsData.UnitNumber       		    =  UnitNumber;  
			      		lotsData.ChildLotNumber		       	=  ChildLotNumber;
			      		lotsData.LotQuantity            	=  LotQuantity;  
			      		lotsData.Ancestor            	    =  Ancestor;
			      		//lotsData.WorkFlowName               =  WorkFlowName;
			      		lotsData.ContextId                  =  CONTEXT_OBJECT.ContextId;
			      		lotsData.OperationName              =  CONTEXT_OBJECT.OperationName;
			      		createJSONData.JSONEntityData  		=  lotsData;
			       		$.ajax({
			       		type : "POST",
			       		url : "/AtachiNGIMES/xsds/shopfloor/LotMerging.xsjs",
			       		contentType : "application/json",
			       		data : JSON.stringify(createJSONData),
			       		dataType : "json",
			       		success : function(data) 
			       		{
			       		    mergeLotButton.setEnabled(false);
			       			sap.m.MessageToast.show(data);
			       			lotsvalueData(UnitNumber);
			       			//lotsContentDataTable.clearSelection();     			
			       		},error : function(response) {
			      			sap.m.MessageToast.show("Request Failed==>",response);
			      			if (response.responseText.indexOf('<html>') == -1)
			      				sap.m.MessageToast.show(JSON.stringify(response.responseText));
			      			else
			      				sap.m.MessageToast.show("Invalid Service Name");			
			             }		
			      	});
			      	    
			      	    
			       }
			return vbox;

		}
		
	}

});


















