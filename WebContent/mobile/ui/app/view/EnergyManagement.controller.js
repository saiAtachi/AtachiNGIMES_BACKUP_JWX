sap.ui.controller("app.view.EnergyManagement", {

	changeScreen1 : function(){
	
	saveLaunchPad=[];
	    var selectedScreen = "Electricity";
		
		if(selectedScreen == ''){
			alert("Please select one screen.");
			
		}
		else{
			
			
			if(selectedScreen == 'Electricity'){ 
				var analytics = sap.ui.getCore().byId("Electricity");
				if(analytics === undefined){
					var Oee = sap.ui.view({id:"Electricity", viewName:"app.view.Electricity", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(Oee);
				}
				app.to('Electricity');
			}
			}},
   changeScreen2 : function(){
	
	saveLaunchPad=[];
	    var selectedScreen = "Count";
		
		if(selectedScreen == ''){
			alert("Please select one screen.");
			
		}
		else{
			
			
			if(selectedScreen == 'Count'){ 
				var analytics = sap.ui.getCore().byId("Count");
				if(analytics === undefined){
					var Oee = sap.ui.view({id:"Count", viewName:"app.view.Count", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(Oee);
				}
				app.to('Count');
			}
			}},
	changeScreen3 : function(){
				
				saveLaunchPad=[];
				    var selectedScreen = "Gas1";
					
					if(selectedScreen == ''){
						alert("Please select one screen.");
						
					}
					else{
						
						if(selectedScreen == 'Gas1'){ 
							var analytics = sap.ui.getCore().byId("Gas1");
							if(analytics === undefined){
								var Oee = sap.ui.view({id:"Gas1", viewName:"app.view.Gas", type:sap.ui.core.mvc.ViewType.JS});
								capApp.addPage(Oee);
							}
							
							app.to('Gas1');
						}
						}},
		changeScreen4 : function(){
							
							saveLaunchPad=[];
							    var selectedScreen = "Oil1";
								
								if(selectedScreen == ''){
									alert("Please select one screen.");
									
								}
								else{
									
									if(selectedScreen == 'Oil1'){ 
										var analytics = sap.ui.getCore().byId("Oil1");
										if(analytics === undefined){
											
											var Oee = sap.ui.view({id:"Oil1", viewName:"app.view.Oil", type:sap.ui.core.mvc.ViewType.JS});
											capApp.addPage(Oee);
										}
										
										app.to('Oil1');
									}
									}},
		changeScreen5 : function(){
			
										saveLaunchPad=[];
										    var selectedScreen = "Air1";
											
											if(selectedScreen == ''){
												alert("Please select one screen.");
												
											}
											else{
												
												if(selectedScreen == 'Air1'){ 
													var analytics = sap.ui.getCore().byId("Air1");
													if(analytics === undefined){
														var Oee = sap.ui.view({id:"Air1", viewName:"app.view.Air", type:sap.ui.core.mvc.ViewType.JS});
														capApp.addPage(Oee);
													}
													
													app.to('Air1');
												}
												}}
			


});
