sap.ui
        .jsview(
                "problem.base.shopfloor.ChangeContext",
                {
                  getControllerName: function() {
                    return "problem.base.shopfloor.ChangeContext";
                  },
                  createContent: function(oController) {
                    var contextPage = sap.ui
                    .view({

                      viewName: "problem.base.designer.context.context",
                      type: sap.ui.core.mvc.ViewType.JS});
     
            return contextPage;
               
                  }});