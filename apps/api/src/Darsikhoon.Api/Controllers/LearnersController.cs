using Darsikhoon.Api.Contracts;
using Darsikhoon.Application.Learners.CreateLearner;
using Darsikhoon.Application.Learners.DeleteLearner;
using Darsikhoon.Application.Learners.GetLearner;
using Darsikhoon.Application.Learners.ListLearners;
using Darsikhoon.Application.Learners.UpdateLearner;
using Darsikhoon.Domain;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Darsikhoon.Api.Controllers;

[ApiController]
[Authorize(Policy = AuthorizationPolicies.ConfirmedEmail)]
[Route("api/account/learners")]
public sealed class LearnersController(IMediator mediator) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List(CancellationToken cancellationToken)
    {
        var learners = await mediator.Send(new ListLearnersQuery(), cancellationToken);
        return Ok(learners);
    }

    [HttpGet("{learnerId:guid}")]
    public async Task<IActionResult> Get(Guid learnerId, CancellationToken cancellationToken)
    {
        var learner = await mediator.Send(new GetLearnerQuery(learnerId), cancellationToken);
        return learner is null ? NotFound() : Ok(learner);
    }

    [HttpPost]
    public async Task<IActionResult> Create(LearnerWriteHttpRequest request, CancellationToken cancellationToken)
    {
        var learner = await mediator.Send(
            new CreateLearnerCommand(request.FirstName, request.LastName, request.BirthDate, request.Phone),
            cancellationToken);
        return learner is null ? Unauthorized() : Ok(learner);
    }

    [HttpPut("{learnerId:guid}")]
    public async Task<IActionResult> Update(
        Guid learnerId,
        LearnerWriteHttpRequest request,
        CancellationToken cancellationToken)
    {
        var learner = await mediator.Send(
            new UpdateLearnerCommand(learnerId, request.FirstName, request.LastName, request.BirthDate, request.Phone),
            cancellationToken);
        return learner is null ? NotFound() : Ok(learner);
    }

    [HttpDelete("{learnerId:guid}")]
    public async Task<IActionResult> Delete(Guid learnerId, CancellationToken cancellationToken)
    {
        var deleted = await mediator.Send(new DeleteLearnerCommand(learnerId), cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
