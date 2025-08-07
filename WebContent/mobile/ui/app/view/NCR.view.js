sap.ui.jsview("app.view.NCR", {
	getControllerName : function() {
		return "app.view.NCR";
	},
	createContent : function(oController) {
		
		 console.log("NCR Enter");
		sequeceId = null;
		ncrDialog = new sap.m.Dialog("ReviewClose", {
			  title: "Review/Close NCR",contentWidth: "80rem",
				contentHeight: "40rem",	
			  content: [vbox = new sap.m.FlexBox({
			    items: [
			        
					
				notifiedTo=new sap.m.Text({text:"NCR Notified To :"}).addStyleClass("label1"),
					 notifiedToTV =  new sap.m.Text({width:'250px'	}),

					notification = new sap.m.Text({text:"NCR Notification:"}).addStyleClass("label1"),
				
					notificationTF =   new sap.m.Text({width:'250px'	}),
					closeNCR = new sap.ui.commons.Button({
						style : sap.ui.commons.ButtonStyle.Accept,
						text : "Close NCR",
							press:function()
							{
								var createNCRLogData = {};
								var data = {};
								
								data.Status = "CLOSED";
								
								data.SequenceIdValue = sequeceId;
								
								
								createNCRLogData.ContextKeyData = {
									ContextId : CONTEXT_OBJECT.ContextId
								};
							
								createNCRLogData.JSONEntityData = data;
								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateNCRLog.xsjs",

											contentType : "application/json",
											data : JSON.stringify(createNCRLogData),
											dataType : "json",

											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
												console.log(data);
	
												var viewData = {};
												viewData.EntityName = "NCRLog";
												 viewData.TimeZone    = [{ColumnName :"OpenedAt"},{ColumnName :"ClosedAt"}];
												 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
											
												viewData.Projection = {

													OpenedAt : true,
													SequenceId:true,
													NotifiedTo : true,
													Notification : true,
													NotificationSent : true,
													Status : true,

													ClosedAt : true,

													DCSObj : {
														DcsName : true
													},
													UnitObj : {
														UnitNumber : true
													},
													OpenedContextObj : {
														EmployeeName : true
													},
													ClosedContextObj : {
														EmployeeName : true
													}

												};
												viewData.OrderBy = [ {
													ColumnName : "Status",
													Desc : true
												} ];
												$.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryServiceNCR.xsjs",

													contentType : "application/json",
													data : JSON.stringify(viewData),
													dataType : "json",

													success : function(data) {

														console.log("NCR LOG Data-", data);

														ncrModel.setData({
															ncrRows : data});
														ncrTable.setModel(ncrModel);
														ncrTable.bindAggregation("items", { path: "/ncrRows", template : ncrTemplate});
										  				
													
														
													}
												});
												
												//closeNCR.setEnabled(false);
												ncrDialog.close();
											}
										});

							}
					})

			    ],
			    direction:"Column",
			    justifyContent: sap.m.FlexJustifyContent.SpaceAround,
			    alignItems: sap.m.FlexAlignItems.Center,
			    fitContainer: true

			  })

			  ], beginButton: new sap.m.Button({text: "Close", press: function() {
				  ncrDialog.close();
				}})});
 
		  var ncrModel = new sap.ui.model.json.JSONModel();
		   var ncrPage = new sap.m.Page({
			     
			  	  title:"NCR Log   ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			      showNavButton: true,
			      footer: oFooter,
			      navButtonTap: function()
			      {
			    	  if(saveLaunchPad!="" ){
							app.to("launchPad");
						}
						else{
						app.to("screenSelection");
						}
			      },
			      content: getControls()
			        }).addStyleClass("BackgroundStyle");
		   return ncrPage;
		
		   function getControls() {	
			   
			   var vbox = new sap.m.VBox({
					items : [	
					         
					         
					         panel =   new sap.m.Panel({
		                           
				                   content: [
				                      ncrTable = new sap.m.Table({
					      				    growing : true,
					      				    growingThreshold: 15,
					      				    width : "1000px",
					      				    inset : false,
					      				    mode: "SingleSelectLeft",
					      				    showUnread : true,
					      				    growingScrollToLoad : false, 
					      				    selectionChange:function(oEvent) {	
					      				    	var oSelectedItem = oEvent.getParameter("listItem");			      						
      				      						var status  = oSelectedItem.getBindingContext().getProperty("Status");
					      			
					      					console.log("status=", status);
					      					if(status =="OPEN")
					      						{
					      						
					      					sequeceId = oSelectedItem.getBindingContext().getProperty("SequenceId");
					      					notifiedToTV.setText(oSelectedItem.getBindingContext().getProperty("NotifiedTo"));
					      				    notificationTF.setText(oSelectedItem.getBindingContext().getProperty("Notification"));
					      					console.log("notifiedToTV=", notifiedToTV);
					      					console.log("notificationTF", notification);
					      					console.log("sequeceId=", sequeceId);
					      					ncrDialog.open();
					      					//closeNCR.focus();
					      					//ncrStatus.setText("");
      				      										      						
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
		      				 					scroll.addContent(ncrTable),
						  
					         
					         ],
					justifyContent : sap.m.FlexJustifyContent.Start,
					alignItems : sap.m.FlexAlignItems.Center
				});
			   
			   
		  	
			   reloadNCRTable();
	
				
		
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "Unit Number"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      })); 
		      
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "DCS Name"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      })); 
		      
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "OpenedAt"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      }));
		      
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "OpenedBy"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      })); 
		 
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "ClosedAt"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      }));
		      
		ncrTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ClosedBy"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      })); 	
		     
		ncrTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "NCR Status"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "50%",
		      })); 
		
		
		
		 ncrTemplate = new sap.m.ColumnListItem({
	    		type : "Navigation",
	    		unread : false,
	    		vAlign : "Middle",
	    		cells : [
	    		         new sap.m.Text({
	    		        	 text : "{UnitObj/UnitNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{DCSObj/DcsName}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{OpenedAt}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{OpenedContextObj/EmployeeName}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{ClosedAt}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{ClosedContextObj/EmployeeName}",
	    		        	 wrapping : false
	    		         }), new sap.m.Text({
	    		        	 text : "{Status}",
	    		        	 wrapping : false
	    		         })
	    		         
	    		         ]
	    	});
		reloadNCRTable();
		function reloadNCRTable()
		{
		
		var viewData = {};
		viewData.EntityName = "NCRLog";
		 viewData.TimeZone    = [{ColumnName :"OpenedAt"},{ColumnName :"ClosedAt"}];
		 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
	
		viewData.Projection = {

			OpenedAt : true,
			SequenceId:true,
			NotifiedTo : true,
			Notification : true,
			NotificationSent : true,
			Status : true,

			ClosedAt : true,

			DCSObj : {
				DcsName : true
			},
			UnitObj : {
				UnitNumber : true
			},
			OpenedContextObj : {
				EmployeeName : true
			},
			ClosedContextObj : {
				EmployeeName : true
			}

		};
		viewData.OrderBy = [ {
			ColumnName : "Status",
			Desc : true
		} ];
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryServiceNCR.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			success : function(data) {

				console.log("NCR LOG Data-", data);

				ncrModel.setData({
					ncrRows : data});
				ncrTable.setModel(ncrModel);
				ncrTable.bindAggregation("items", { path: "/ncrRows", template : ncrTemplate});
  				
			
				
			}
		});
		}
		
	
		
		
		
	
		return vbox;
	}
	}
});
