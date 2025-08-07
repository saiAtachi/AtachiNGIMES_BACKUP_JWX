sap.ui.jsview("problem.base.education.education_explore", {
	getControllerName : function() {
		return "problem.base.education.education_explore";
	},	
	createContent : function(oController) {
    //var baseeducationModel = new education.ui.model.json.JSONModel();
   
    
		var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '680px',
			columns : 5,
			widths : [ '180px', '200px', '80px', '10px', '10px' ]
		});
		
		
		
		
	return oLayout2;

	}
	
	
	
	
	
	
	
	});
