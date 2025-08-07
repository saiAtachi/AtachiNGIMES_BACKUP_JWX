sap.ui
        .jsview(
                "com.atachi.base.shopfloor.ChangeContext",
                {
                  getControllerName: function() {
                    return "com.atachi.base.shopfloor.ChangeContext";
                  },
                  createContent: function(oController) {
                    var contextPage = sap.ui
                    .view({

                      viewName: "com.atachi.base.designer.context.context",
                      type: sap.ui.core.mvc.ViewType.JS});
     
            return contextPage;
               
                  }});