
var analyticsEntityName = "";
sap.ui
        .jsview(
                "com.atachi.base.analytics.analytics_modification",
                {
                  getControllerName: function() {
                    return "com.atachi.base.analytics.analytics_modification";
                  },
                  createContent: function(oController) {
                	  var analyticsModificationLayout = new sap.ui.commons.layout.MatrixLayout(
                              {
                                layoutFixed: true,
                                width: '1000px'
                                });
             	     
             	     return analyticsModificationLayout
                  }});
