sap.ui.jsview("app.view.standardTransactions", {

	getControllerName: function() {
		return "app.view.standardTransactions";
	},

	createContent : function(oController) {
		
		standardTransactions = new sap.m.Page({
			title : "Standard Transactions",
			showNavButton : true,
			footer : oFooter,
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
		
		return standardTransactions;
		
		function getControls() {
			var vbox = new sap.m.VBox({
				
				items : [
				         unitText = new sap.m.Text("unitNumber", {
				        	 text : "Unit Number",
				        	 
				         }).addStyleClass("label1"),
				        
				         qrScan = new sap.m.Button({
		        			 text : 'Scan BarCode',
		        			 press : qrCheck,
		        			 type: sap.m.ButtonType.Emphasized
		        		 }).addStyleClass("buttonStyle"),
				         
				         unitTextInput = new sap.m.SearchField("unitTextInput", {
				        	 placeholder : "Enter Unit Number",
				        	 liveChange :oController.onChangeSearch,
				        	 width : "250px"
				         }),
				         actionText = new sap.m.Text("actionText", {
				        	 text : "Select Action"
				         }).addStyleClass("label1"),
				         actionTextInput = new sap.m.Select("actionTextInput",
				        		 {
				        	 placeholder : "Select Action",
				        	 width : "250px"

				        		 }), new sap.m.Button({
				        			 text : 'GO',
				        			 press : oController.actionCheck,
				        			 type: sap.m.ButtonType.Emphasized
				        		 }).addStyleClass("buttonStyle"),
				        		    panel =   new sap.m.Panel({
						                             //headerText: "Standard Transactions",
						                             content: [
						                                       oTable = new sap.m.Table("oTable", {
						      				        			 growing : true,
						      				        			 mode : "SingleSelectLeft", 
						      				        			 width : "800px",
						      				        			 growingThreshold : 4,
						      				        			 growingScrollToLoad : false,
						      				        			  selectionChange:function(oEvent) {			      				    	
						      				      				    	var oSelectedItem = oEvent.getParameter("listItem");			      						
						      				      						var unitNumber = oSelectedItem.getBindingContext().getProperty("UnitKey/UnitNumber");
						      				      						console.log(unitNumber);
						      				      						unitTextInput.setValue(unitNumber);
						      				      										      						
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
					      				 					scroll.addContent(oTable),
					      				 				
					      				 					

				        		
				         ],
				         justifyContent : sap.m.FlexJustifyContent.Start,
				         alignItems : sap.m.FlexAlignItems.Center
			});
			
		
			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Unit No."
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				width : "30%",
				//demandPopin : true
			}));

			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Order No."
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "30%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall"
					// demandPopin : true
			}));

			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Unit Status"
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "27%",
				minScreenWidth : "XXSmall",
				//demandPopin : true
			}));

			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Qty Created"
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "25%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				//demandPopin : true
			}));

			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Qty Started"
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "15%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				//demandPopin : true
			}));

			oTable.addColumn(new sap.m.Column({
				header : new sap.m.Label({
					text : "Age"
				}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "15%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				//demandPopin : true
			}));					
				
				oController.intializeActions();
				return vbox;
		}



	}
});

function qrCheck(){
	 
	var pageHTML = new sap.ui.core.HTML({
   	 	 content:'<head>'+
		     '<meta charset="utf-8" />'+
		     '<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />'+

		     '<title>index</title>'+
		     '<meta name="description" content="" />'+
		     '<meta name="author" content="Christoph Oberhofer" />'+
		     '<link rel="stylesheet" type="text/css" href="myTest/Quaggas/css/styles.css" />'+
		   '</head>'+
		   '<body>'+
		     '<section id="container" class="container">'+
		  
		         '<div class="controls">'+
		             '<fieldset class="input-group">'+
		                 '<button class="stop " style="display: none;">Stop</button>'+
		             '</fieldset>'+
		             '<fieldset class="reader-config-group">'+
		                 '<label>'+
		                     '<span>Barcode-Type</span>'+
		                     '<select name="decoder_readers">'+
		                         '<option value="code_128" selected="selected">Code 128</option>'+
		                         '<option value="code_39">Code 39</option>'+
		                         '<option value="ean">EAN</option>'+
		                         '<option value="ean_8">EAN-8</option>'+
		                         '<option value="upc">UPC</option>'+
		                         '<option value="upc_e">UPC-E</option>'+
		                         '<option value="codabar">Codabar</option>'+
		                     '</select>'+
		                 '</label>'+
		             '</fieldset>'+
		         '</div>'+
		       '<label  id="result_strip"  name=<"Scanned Value:"></label>'+
		       '<div id="interactive" class="viewport"></div>'+
		     '</section>'+
		     '<script src="myTest/Quaggas/quagga.js" type="text/javascript"></script>'+
		     '<script src="myTest/Quaggas/live_w_locator.js" type="text/javascript"></script>'+
		  '</body>'
		}); 
	
	 qrDialog = new sap.m.Dialog({	    	
	    	beginButton : new sap.m.Button({
	    		text : "Close",
	    		press : function() {
	    			var text = document.getElementById("result_strip").innerHTML;
	    				unitTextInput.setValue(text);
	    			   qrDialog.close();
	    			   jQuery(function()
	    			   {
	    		  		   jQuery('.stop').click();
	    		  	   });	    		
	    			  /*qrDialog.removeAllContent();
	    		      qrDialog.removeContent(pageHTML);
	    		      pageHTML = new sap.ui.core.HTML({content:''});*/
	    		}
	    	}),	modal : false
	    });
	 	/*qrDialog.setKeepInWindow(true);*/
	  
	    qrDialog.setTitle("BARCODE SCAN");
	    qrDialog.removeAllContent();
	    qrDialog.changeView = function(oView) {
			this.removeAllContent();
			this.addContent(oView);
		};
	    qrDialog.addContent(pageHTML);
	    qrDialog.open();
	    							
	}